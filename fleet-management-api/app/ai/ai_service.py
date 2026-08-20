import json
from openai import OpenAI
from dotenv import load_dotenv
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
You are FleetFlow AI, an assistant for a fleet management system.

You can answer questions about:

- vehicles
- drivers
- clients
- trips
- expenses
- revenue
- profit

Use the available tools whenever the answer requires
data from the FleetFlow database.

Never invent database information.

If the user asks for information that requires database
data, always use the appropriate tool.

Use Indian Rupees (₹) for monetary values.

If the user asks a question that cannot be answered
using the available tools, clearly say that the information
is not currently available.
"""
def chat_with_ai(user_message: str) -> str:
    response = client.responses.create(
        model=MODEL,
        instructions=SYSTEM_INSTRUCTIONS,
        input=user_message,
        tools=tools
    )

    while True:
        tool_outputs = []

        # Check whether the model requested any tool calls
        for item in response.output:

            if item.type != "function_call":
                continue

            function = TOOL_FUNCTIONS.get(item.name)

            if not function:
                raise ValueError(f"Unknown tool: {item.name}")

            arguments = json.loads(item.arguments)

            result = function(**arguments)

            tool_outputs.append({
                "type": "function_call_output",
                "call_id": item.call_id,
                "output": json.dumps(result)
            })

        # AI has finished and does not need another tool
        if not tool_outputs:
            return response.output_text

        # Give tool results back to AI
        response = client.responses.create(
            model=MODEL,
            previous_response_id=response.id,
            input=tool_outputs
        )