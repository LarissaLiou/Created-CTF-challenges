### First part of the challenge
1. Open console via developer tools (right click + inspect or ctrl + shift + i)
2. there should be the first part of the flag `SSMCTF{W3b_`

### Second part of the challenge
1. Open the cookies via developer tools 
2. Decode base64 via cyberchef https://gchq.github.io/CyberChef/
3. you will get the second part of the flag `1s_s0`

### Third part of the challenge
1. Using burpsuite, click on proxy tab --> intercept, turn intercept to on, open browser and enter the url
2. click on the submit button to send a request
3. modify the headers to a post request
4. click forward to get the third part of the flag `_f4n_`

### Last part of the challenge
1. go to the endpoint '/read?file=flag.txt' to get the flag `64cf55}`