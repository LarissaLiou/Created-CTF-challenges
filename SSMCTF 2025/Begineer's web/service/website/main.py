from flask import Flask, render_template, request, send_file, abort
import os

app = Flask(__name__)

@app.route('/', methods = ['GET', 'POST'])
def index():
    if request.method == 'POST':
        return "_f4n_"
    return render_template('index.html')
    
@app.route('/read')
def read():
    file_path = request.args.get('file')

    base_dir = os.getcwd()
    full_path = os.path.abspath(os.path.join(base_dir, file_path))
    if not full_path.startswith(base_dir):
        abort(403)
    if not os.path.isfile(full_path):
        abort(404)
    return send_file(file_path)


if __name__ == "__main__":
    app.run(host="0.0.0.0", debug = False)