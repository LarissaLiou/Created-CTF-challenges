import pymongo
from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

@app.route('/')
def index():
    return 'hi'

### searching
@app.route('/search/<field>', methods=['GET']) 
def search(field):
    try:
        mongo_uri = os.getenv("MONGO_URI", "mongodb://127.0.0.1:27017/")
        client = pymongo.MongoClient(mongo_uri)
        db = client['maimai']

        ### some real good songs
        if db.records.count_documents({}) == 0:
            key = os.getenv("KEY")
            db.records.insert_one({'name': 'iamiam', 'song': 'Regulus', 'score': '97.2623', 'key': key})
            db.records.insert_one({'name': 'iamiam', 'song': 'the EmpErroR', 'score': '100.9666'})
            db.records.insert_one({'name': 'anotherUser', 'song': 'Oshama Scramble!', 'score': '100.5000'})
            db.records.insert_one({'name': 'galfevahtonodi', 'song': 'Straight Into The Lights', 'score': '100.9638'})
    except pymongo.errors.ConnectionFailure as e:
        print(f"Could not connect to MongoDB: {e}")
        db = None

    if db is None:
        return jsonify({"error": "Database connection failed"}), 500

    search_term = request.args.get('query')

    ### prevent checking for key
    if field.lower() == 'key':
        return jsonify({"error": "cannot query for key"})
    
    ### checking if search term exists, if don't exist, display everything
    if search_term == "":
        cur = db.records.find({}, {"name": 1, "song": 1, "score": 1})
        results_list = []
        for result in cur:
            if '_id' in result:
                result['_id'] = str(result['_id'])
            results_list.append(result)
        return jsonify(results_list), 200
    else:

        ### whitelist
        search_term = search_term.lower()
        whitelist = 'abcdefghijklmnopqrstuvwxyz1234567890$\"\'[]{}: '
        for char in search_term:
            if char not in whitelist:
                return jsonify({"error": "invalid characters detected"}), 500

        ### blacklist
        blacklist = ['$where', '$regex']
        for char in blacklist:
            if char in search_term:
                return jsonify({"error": "Malicious NoSQL payload detected"}), 500
            
                
        ### if search term exists, convert to right format
        try:    
            search_term = json.loads(search_term)
        except:
            search_term = str(search_term)

        search_term = {field: search_term}

        ### search for song
        try:
            cur = db.records.find(search_term, {"name": 1, "song": 1, "score": 1})
            results_list = []
            for result in cur:
                if '_id' in result:
                    result['_id'] = str(result['_id'])
                results_list.append(result)
            client.close()
            return jsonify(results_list), 200

        ### error handling
        except pymongo.errors.OperationFailure as e:
            return jsonify({"error": "Database query error"}), 500
        except Exception as e:
            return jsonify({"error": "An unexpected server error occurred"}), 500

@app.route('/keychecker', methods=['POST'])
def keycheck():
    key = request.form.get('key')
    correctkey = os.getenv("KEY")
    flag = os.getenv("FLAG")
    if not correctkey or not flag:
        return jsonify({"error": "key or flag could not be retrieved"})
    
    if key == correctkey:
        return jsonify({"flag": flag})
    else:
        return jsonify({"error": "wrongkey"})

### no console for u
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)