import json
from openai import OpenAI
from dotenv import load_dotenv
from app.schemas.chat_schema import ChatResponse
from app.ai.tools.vehicles_tools import ALL_VEHICLES_TOOL, SEARCH_VEHICLES_TOOL, VEHICLE_DETAILS_TOOL
from app.ai.tools.profit_tools import MONTHLY_PROFIT_TOOL
from app.ai.tools_registry import TOOL_FUNCTIONS

load_dotenv()

client = OpenAI()

MODEL = "gpt-4o-mini"

tools = [
    ALL_VEHICLES_TOOL,
    MONTHLY_PROFIT_TOOL,
    SEARCH_VEHICLES_TOOL,
    VEHICLE_DETAILS_TOOL
]

SYSTEM_INSTRUCTIONS = """
You are an AI assistant for a Fleet Management application.

You have access to tools that can retrieve fleet data.

Your final response MUST always be valid JSON with this exact structure:

{
    "type": "text" | "table",
    "content": string | null,
    "title": string | null,
    "columns": string[] | null,
    "rows": object[] | null
}

IMPORTANT RESPONSE RULES:

1. If the user asks for a LIST, COLLECTION, RECORDS, DETAILS, DATA,
   or multiple entities, ALWAYS return type="table".

2. Examples of requests that MUST return type="table":

   - "List my vehicles"
   - "Show all vehicles"
   - "What vehicles do I have?"
   - "Show my drivers"
   - "List all clients"
   - "Show all trips"
   - "Give me vehicle details"
   - "Which vehicles are active?"

3. NEVER put multiple database records inside "content".

4. For table responses:
   - type MUST be "table"
   - content MUST be null
   - title MUST contain a useful title
   - columns MUST contain the column names
   - rows MUST contain the actual records

5. Example:

User:
"List my vehicles"

Correct response:

{
    "type": "table",
    "content": null,
    "title": "Vehicles",
    "columns": [
        "name",
        "registrationNumber",
        "vehicleType",
        "capacity",
        "purchaseDate",
        "status",
        "notes"
    ],
    "rows": [
        {
            "name": "Tata 407",
            "registrationNumber": "HR26AB1234",
            "vehicleType": "Truck",
            "capacity": 12000,
            "purchaseDate": "2022-04-15",
            "status": "Active",
            "notes": "Primary long-distance vehicle"
        }
    ]
}

6. Use type="text" ONLY when the answer is conversational,
   explanatory, or a single simple value.

Example:

User:
"How many vehicles do I have?"

Response:

{
    "type": "text",
    "content": "You have 5 vehicles.",
    "title": null,
    "columns": null,
    "rows": null
}

7. NEVER return Markdown.
8. NEVER use numbered lists for database records.
9. NEVER put table data into content.
10. Always return valid JSON.
"""

def parse_ai_response(output_text: str) -> ChatResponse:
    """
    Convert whatever the LLM returns into our standard ChatResponse.
    """

    try:
        data = json.loads(output_text)

        # Expected response:
        # {
        #   "type": "table",
        #   "title": "Vehicles",
        #   "columns": ["registrationNumber", "vehicleType"],
        #   "rows": [...]
        # }

        if isinstance(data, dict):
            return ChatResponse.model_validate(data)

        # JSON was valid but wasn't an object
        return ChatResponse(
            type="text",
            content=str(data)
        )

    except (json.JSONDecodeError, ValueError):
        # LLM returned normal text instead of JSON
        return ChatResponse(
            type="text",
            content=output_text
        )

def execute_tool_call(item) -> dict:
    """
    Execute a single LLM requested tool call.
    """

    function = TOOL_FUNCTIONS.get(item.name)

    if not function:
        raise ValueError(f"Unknown tool: {item.name}")

    arguments = json.loads(item.arguments)

    result = function(**arguments)

    return {
        "type": "function_call_output",
        "call_id": item.call_id,
        "output": json.dumps(result)
    }


def chat_with_ai(user_message: str) -> ChatResponse:
    response = client.responses.create(
        model=MODEL,
        instructions=SYSTEM_INSTRUCTIONS,
        input=user_message,
        tools=tools
    )

    while True:
        tool_outputs = []
        last_tool_result = None

        for item in response.output:

            if item.type != "function_call":
                continue

            tool_output = execute_tool_call(item)

            tool_outputs.append(tool_output)

        # -----------------------------------------------------
        # 3. AI has finished
        # -----------------------------------------------------

        if not tool_outputs:

            return parse_ai_response(
                response.output_text
            )


        if (
            isinstance(last_tool_result, dict)
            and "columns" in last_tool_result
            and "rows" in last_tool_result
        ):
            return ChatResponse(
                type="table",
                content=None,
                title=last_tool_result.get("title", "Results"),
                columns=last_tool_result["columns"],
                rows=last_tool_result["rows"]
            )

        # -----------------------------------------------------
        # 4. Send tool results back to AI
        # -----------------------------------------------------

        response = client.responses.create(
            model=MODEL,
            previous_response_id=response.id,
            input=tool_outputs
        )