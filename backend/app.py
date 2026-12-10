
from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
from gtts import gTTS
from io import BytesIO

app = Flask(__name__)
CORS(app)

@app.route("/convert", methods=["POST"])
def convert():
    try:
        data = request.get_json()
        text = data.get("text", "").strip()
        language = data.get("language", "en")

        if not text:
            return jsonify({"error": "Enter some text"}), 400

        audio = gTTS(text=text, lang=language)
        audio_file = BytesIO()
        audio.write_to_fp(audio_file)
        audio_file.seek(0)

        return send_file(
            audio_file,
            mimetype="audio/mpeg",
            download_name="voiceverse.mp3"
        )

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)
