from flask import Flask, jsonify
from flask_cors import CORS
import logging
from config.settings import Config
from routes.predict import predict_bp

def create_app():
    """Create and configure the Flask app."""
    app = Flask(__name__)
    
    # Enable CORS for all routes (frontend integration)
    CORS(app)
    
    # Load configuration
    app.config.from_object(Config)
    
    # Set up basic logging
    logging.basicConfig(level=logging.INFO)
    logger = logging.getLogger(__name__)

    # Register blueprints (routes)
    app.register_blueprint(predict_bp, url_prefix='/api')
    
    @app.route('/')
    def health_check():
        """A basic health check to ensure the API is running."""
        return jsonify({"status": "Backend API is up and running!"}), 200

    @app.errorhandler(404)
    def not_found(e):
        """Global error handler for missing routes."""
        return jsonify({"error": "Resource not found"}), 404
        
    @app.errorhandler(500)
    def internal_error(e):
        """Global error handler for server crashes."""
        return jsonify({"error": "Internal server error"}), 500

    return app

if __name__ == "__main__":
    app = create_app()
    # Run the server on port specified in config (default: 5001)
    app.run(host='0.0.0.0', port=Config.PORT, debug=Config.DEBUG)
