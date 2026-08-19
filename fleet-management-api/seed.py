from datetime import date

from app.core.database import SessionLocal

from app.models.vehicle_model import Vehicle
from app.models.driver_model import Driver
from app.models.client_model import Client
from app.models.trip_model import Trip
from app.models.trip_expense_model import TripExpense


def seed_database():
    db = SessionLocal()

    try:
        # ============================================================
        # VEHICLES
        # ============================================================

        vehicles = [
            Vehicle(
                registration_number="HR26AB1234",
                make="Tata",
                capacity=12000,
                model="407",
                vehicle_type="Truck",
                purchase_date=date(2022, 4, 15),
                status="Active",
                notes="Primary long-distance vehicle",
            ),
            Vehicle(
                registration_number="DL01XY5678",
                make="Ashok Leyland",
                capacity=10000,
                model="Dost",
                vehicle_type="Truck",
                purchase_date=date(2021, 8, 20),
                status="Active",
                notes="Used mainly for North India routes",
            ),
            Vehicle(
                registration_number="HR55CD9012",
                make="Mahindra",
                capacity=7500,
                model="Bolero Pickup",
                vehicle_type="Pickup",
                purchase_date=date(2023, 2, 10),
                status="Active",
                notes="Suitable for short-distance deliveries",
            ),
            Vehicle(
                registration_number="UP16EF3456",
                make="Tata",
                capacity=15000,
                model="LPT 1618",
                vehicle_type="Truck",
                purchase_date=date(2020, 11, 5),
                status="Active",
                notes="High-capacity freight vehicle",
            ),
            Vehicle(
                registration_number="DL05GH7890",
                make="Eicher",
                capacity=9000,
                model="Pro 2055",
                vehicle_type="Truck",
                purchase_date=date(2022, 9, 12),
                status="Maintenance",
                notes="Scheduled maintenance in August",
            ),
        ]

        db.add_all(vehicles)
        db.flush()

        print("✓ Vehicles inserted")

        # ============================================================
        # DRIVERS
        # ============================================================

        drivers = [
            Driver(
                license_number="DL1420110012345",
                name="Rajesh Kumar",
                phone="9876543210",
                daily_wage=1200,
                joining_date=date(2021, 3, 15),
                status="Active",
                notes="Experienced long-distance driver",
            ),
            Driver(
                license_number="HR2620150067890",
                name="Amit Singh",
                phone="9812345678",
                daily_wage=1100,
                joining_date=date(2022, 6, 10),
                status="Active",
                notes="Regular Delhi-NCR routes",
            ),
            Driver(
                license_number="UP1620140034567",
                name="Suresh Yadav",
                phone="9898765432",
                daily_wage=1150,
                joining_date=date(2021, 11, 20),
                status="Active",
                notes="Experienced highway driver",
            ),
            Driver(
                license_number="DL0520160089012",
                name="Vikram Sharma",
                phone="9765432109",
                daily_wage=1250,
                joining_date=date(2020, 8, 5),
                status="Active",
                notes="Specializes in heavy vehicles",
            ),
            Driver(
                license_number="HR5520180011223",
                name="Manoj Kumar",
                phone="9955443322",
                daily_wage=1000,
                joining_date=date(2023, 1, 12),
                status="Inactive",
                notes="Currently unavailable",
            ),
        ]

        db.add_all(drivers)
        db.flush()

        print("✓ Drivers inserted")

        # ============================================================
        # CLIENTS
        # ============================================================

        clients = [
            Client(
                name="ABC Logistics Pvt Ltd",
                phone="9811112233",
                address="Okhla Industrial Area, New Delhi",
                email="contact@abclogistics.com",
                status="Active",
                notes="Regular logistics client",
            ),
            Client(
                name="Sharma Distributors",
                phone="9822223344",
                address="Sector 18, Gurugram, Haryana",
                email="accounts@sharmadistributors.com",
                status="Active",
                notes="Weekly transportation requirement",
            ),
            Client(
                name="Delhi Wholesale Mart",
                phone="9833334455",
                address="Azadpur, New Delhi",
                email="admin@delhiwholesale.com",
                status="Active",
                notes="Wholesale goods transportation",
            ),
            Client(
                name="North India Traders",
                phone="9844445566",
                address="Industrial Area, Panipat",
                email="billing@northindiatraders.com",
                status="Active",
                notes="Regular Haryana routes",
            ),
            Client(
                name="Fresh Foods India",
                phone="9855556677",
                address="Sector 63, Noida",
                email="transport@freshfoodsindia.com",
                status="Inactive",
                notes="Client currently inactive",
            ),
        ]

        db.add_all(clients)
        db.flush()

        print("✓ Clients inserted")

        # ============================================================
        # TRIPS
        # ============================================================

        trips = [
            Trip(
                trip_date=date(2026, 8, 1),
                vehicle_id=vehicles[0].id,
                driver_id=drivers[0].id,
                client_id=clients[0].id,
                pickup_location="Delhi",
                destination="Jaipur",
                fare=18000,
                distance=280,
                status="Completed",
                notes="Regular freight delivery",
            ),
            Trip(
                trip_date=date(2026, 8, 2),
                vehicle_id=vehicles[1].id,
                driver_id=drivers[1].id,
                client_id=clients[1].id,
                pickup_location="Gurugram",
                destination="Chandigarh",
                fare=15000,
                distance=290,
                status="Completed",
                notes=None,
            ),
            Trip(
                trip_date=date(2026, 8, 4),
                vehicle_id=vehicles[2].id,
                driver_id=drivers[2].id,
                client_id=clients[2].id,
                pickup_location="Delhi",
                destination="Agra",
                fare=12000,
                distance=235,
                status="Completed",
                notes="Food products delivery",
            ),
            Trip(
                trip_date=date(2026, 8, 6),
                vehicle_id=vehicles[3].id,
                driver_id=drivers[3].id,
                client_id=clients[3].id,
                pickup_location="Panipat",
                destination="Delhi",
                fare=22000,
                distance=160,
                status="Completed",
                notes="Heavy freight delivery",
            ),
            Trip(
                trip_date=date(2026, 8, 8),
                vehicle_id=vehicles[4].id,
                driver_id=drivers[0].id,
                client_id=clients[0].id,
                pickup_location="Delhi",
                destination="Lucknow",
                fare=28000,
                distance=555,
                status="Completed",
                notes="Long-distance freight",
            ),
            Trip(
                trip_date=date(2026, 8, 10),
                vehicle_id=vehicles[0].id,
                driver_id=drivers[1].id,
                client_id=clients[2].id,
                pickup_location="Delhi",
                destination="Mathura",
                fare=10000,
                distance=180,
                status="Completed",
                notes=None,
            ),
            Trip(
                trip_date=date(2026, 8, 11),
                vehicle_id=vehicles[1].id,
                driver_id=drivers[2].id,
                client_id=clients[1].id,
                pickup_location="Gurugram",
                destination="Jaipur",
                fare=17000,
                distance=245,
                status="Completed",
                notes=None,
            ),
            Trip(
                trip_date=date(2026, 8, 13),
                vehicle_id=vehicles[2].id,
                driver_id=drivers[3].id,
                client_id=clients[3].id,
                pickup_location="Delhi",
                destination="Panipat",
                fare=9000,
                distance=155,
                status="Completed",
                notes=None,
            ),
            Trip(
                trip_date=date(2026, 8, 14),
                vehicle_id=vehicles[3].id,
                driver_id=drivers[0].id,
                client_id=clients[0].id,
                pickup_location="Delhi",
                destination="Karnal",
                fare=16000,
                distance=125,
                status="Completed",
                notes="Return freight trip",
            ),
            Trip(
                trip_date=date(2026, 8, 15),
                vehicle_id=vehicles[4].id,
                driver_id=drivers[1].id,
                client_id=clients[2].id,
                pickup_location="Noida",
                destination="Delhi",
                fare=8000,
                distance=45,
                status="Completed",
                notes="Short-distance delivery",
            ),
        ]

        db.add_all(trips)
        db.flush()

        print("✓ Trips inserted")

        # ============================================================
        # TRIP EXPENSES
        # ============================================================

        expenses = [
            TripExpense(
                trip_id=trips[0].id,
                category="Fuel",
                amount=6500,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[0].id,
                category="Toll",
                amount=1200,
                description="Delhi-Jaipur highway toll",
            ),
            TripExpense(
                trip_id=trips[0].id,
                category="Driver Wage",
                amount=1200,
                description="Daily driver wage",
            ),

            TripExpense(
                trip_id=trips[1].id,
                category="Fuel",
                amount=5200,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[1].id,
                category="Toll",
                amount=1500,
                description="Highway toll",
            ),

            TripExpense(
                trip_id=trips[2].id,
                category="Fuel",
                amount=4000,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[2].id,
                category="Driver Wage",
                amount=1150,
                description="Daily driver wage",
            ),

            TripExpense(
                trip_id=trips[3].id,
                category="Fuel",
                amount=7200,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[3].id,
                category="Toll",
                amount=900,
                description="Highway toll",
            ),
            TripExpense(
                trip_id=trips[3].id,
                category="Driver Wage",
                amount=1250,
                description="Daily driver wage",
            ),

            TripExpense(
                trip_id=trips[4].id,
                category="Fuel",
                amount=9500,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[4].id,
                category="Toll",
                amount=2200,
                description="Expressway toll",
            ),
            TripExpense(
                trip_id=trips[4].id,
                category="Driver Wage",
                amount=1200,
                description="Daily driver wage",
            ),

            TripExpense(
                trip_id=trips[5].id,
                category="Fuel",
                amount=3500,
                description="Diesel",
            ),

            TripExpense(
                trip_id=trips[6].id,
                category="Fuel",
                amount=5800,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[6].id,
                category="Toll",
                amount=1800,
                description="Highway toll",
            ),

            TripExpense(
                trip_id=trips[7].id,
                category="Fuel",
                amount=3200,
                description="Diesel",
            ),

            TripExpense(
                trip_id=trips[8].id,
                category="Fuel",
                amount=4500,
                description="Diesel",
            ),
            TripExpense(
                trip_id=trips[8].id,
                category="Maintenance",
                amount=3500,
                description="Minor vehicle maintenance",
            ),

            TripExpense(
                trip_id=trips[9].id,
                category="Fuel",
                amount=1800,
                description="Diesel",
            ),
        ]

        db.add_all(expenses)

        # ============================================================
        # COMMIT
        # ============================================================

        db.commit()

        print()
        print("===================================")
        print("Database seeded successfully!")
        print("===================================")
        print(f"Vehicles : {len(vehicles)}")
        print(f"Drivers  : {len(drivers)}")
        print(f"Clients  : {len(clients)}")
        print(f"Trips    : {len(trips)}")
        print(f"Expenses : {len(expenses)}")
        print("===================================")

    except Exception as e:
        db.rollback()

        print()
        print("===================================")
        print("Error while seeding database")
        print("===================================")
        print(e)

        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()