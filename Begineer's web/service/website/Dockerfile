# Use an official Python runtime as the base image
FROM python:3.10-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set working directory inside the container
WORKDIR /website

# Copy app files into the container
COPY . .

# Install dependencies
RUN pip install --upgrade pip \
    && pip install flask

# Expose the port Flask runs on
EXPOSE 5000

# Run the app
CMD ["python", "main.py"]
