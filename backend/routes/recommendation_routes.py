from flask import Blueprint, request, jsonify
from logic.recommender import get_recommendation

recommendation = Blueprint("recommendation", __name__)

@recommendation.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    result = get_recommendation(data)
    return jsonify(result)