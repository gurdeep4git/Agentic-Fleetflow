
from app.ai.tools.vehicles import get_all_vehicles, get_vehicle_details, search_vehicles
from app.ai.tools.profit import get_monthly_profit

TOOL_FUNCTIONS = {
    "get_all_vehicles": get_all_vehicles,
    "get_monthly_profit": get_monthly_profit,
    "search_vehicles":search_vehicles,
    "get_vehicle_details":get_vehicle_details
}