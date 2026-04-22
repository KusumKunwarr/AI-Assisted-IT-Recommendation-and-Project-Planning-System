def get_recommendation(data):

    business_type = data.get("business_type")
    goal = data.get("goal")
    budget = data.get("budget")
    booking = data.get("booking")

    # RULE 1
    if business_type == "Retail" and goal == "Increase Sales":
        return {
            "service": "E-commerce Website",
            "features": ["Cart", "Payment Gateway", "Admin Panel"],
            "tech_stack": ["React", "Flask", "PostgreSQL"],
            "timeline": "2-4 weeks",
            "cost": "Medium"
        }

    # RULE 2
    if business_type == "Service" and booking == "Yes":
        return {
            "service": "Appointment Booking System",
            "features": ["Booking System", "Calendar", "Notifications"],
            "tech_stack": ["React", "Flask", "PostgreSQL"],
            "timeline": "3-5 weeks",
            "cost": "Medium"
        }

    # RULE 3
    if budget == "High":
        return {
            "service": "Full Digital Platform",
            "features": ["Web App", "Mobile App", "Dashboard"],
            "tech_stack": ["React", "Flask", "PostgreSQL", "React Native"],
            "timeline": "6-10 weeks",
            "cost": "High"
        }

    # DEFAULT
    return {
        "service": "Basic Business Website",
        "features": ["Homepage", "Contact Form"],
        "tech_stack": ["HTML", "CSS", "Flask"],
        "timeline": "1-2 weeks",
        "cost": "Low"
    }