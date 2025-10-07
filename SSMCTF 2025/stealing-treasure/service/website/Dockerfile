FROM python:3.13-slim

# Set working directory
WORKDIR /website

# Copy current directory contents into the container
COPY . .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Set the command to run the app
CMD ["python", "main.py"]

# Exposing server port
EXPOSE 5000