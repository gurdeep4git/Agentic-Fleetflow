import json
from openai import OpenAI
from dotenv import load_dotenv
from app.ai.tools.vehicles_tools import ALL_VEHICLES_TOOL
from app.ai.tools.profit_tools import MONTHLY_PROFIT_TOOL
from app.ai.tools.profit import get_monthly_profit
from app.ai.tools_registry import TOOL_FUNCTIONS

load_dotenv()

client = OpenAI()

MODEL = "gpt-4o-mini"

tools = [
    ALL_VEHICLES_TOOL,
    MONTHLY_PROFIT_TOOL,
]


SYSTEM_INSTRUCTIONS = """
You are FleetFlow AI, an assistant for a fleet management application.

You can answer questions about:

- vehicles
- fleet financial data

Use the available tools whenever the user asks for
information that requires database data.

Never invent database information.

Only use numbers returned by database tools.

Give answers in simple, clear language.

Use Indian Rupees (₹) when discussing money.
"""
def chat_with_ai(user_message: str) -> str:
    response = client.responses.create(
        model=MODEL,
        instructions=SYSTEM_INSTRUCTIONS,
        input=user_message,
        tools=tools
    )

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

    # No tool was called
    if not tool_outputs:
        return response.output_text

    # Send all tool results back to the model
    response = client.responses.create(
        model=MODEL,
        previous_response_id=response.id,
        input=tool_outputs
    )

    return response.output_text