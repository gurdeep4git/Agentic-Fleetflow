ALL_VEHICLES_TOOL = {
    "type": "function",
    "name": "get_all_vehicles",
    "description": (
        "Get a list of all vehicles in the fleet. "
        "Use this tool when the user asks about available vehicles, "
        "vehicle count, vehicle list, registration numbers, or fleet vehicles."
        "show list of vehicles readable format in bullet points"
    ),
    "parameters": {
        "type": "object",
        "properties": {},
        "required": [],
        "additionalProperties": False
    }
}

VEHICLE_DETAILS_TOOL = {
    "type": "function",
    "name": "get_vehicle_details",
    "description": (
        "Get detailed information about a specific vehicle. "
        "Use this tool when the user asks about a particular vehicle, "
        "such as its registration number, model, capacity, status, "
        "purchase date, or other vehicle information."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "registration_number": {
                "type": "string",
                "description": "The registration number of the vehicle"
            }
        },
        "required": ["registration_number"],
        "additionalProperties": False
    }
}

SEARCH_VEHICLES_TOOL = {
    "type": "function",
    "name": "search_vehicles",
    "description": """
        Search the fleet's vehicles.

        Use this tool when the user asks to:
        - find vehicles
        - list vehicles
        - filter vehicles
        - find vehicles by registration number
        - find vehicles by status
        - find vehicles by make
        - find vehicles by type
        - filter vehicles by capacity

        All parameters are optional. Multiple filters can be combined.
    """,
    "parameters": {
        "type": "object",
        "properties": {
            "registration_number": {
                "type": ["string", "null"],
                "description": "Vehicle registration number"
            },
            "status": {
                "type": ["string", "null"],
                "description": "Vehicle status"
            },
            "vehicle_type": {
                "type": ["string", "null"],
                "description": "Vehicle type"
            },
            "make": {
                "type": ["string", "null"],
                "description": "Vehicle manufacturer"
            },
            "min_capacity": {
                "type": ["number", "null"],
                "description": "Minimum vehicle capacity"
            },
            "max_capacity": {
                "type": ["number", "null"],
                "description": "Maximum vehicle capacity"
            }
        }
    }
}