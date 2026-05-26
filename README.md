# FULL-STACK Project

Ye project ek simple full-stack app hai jisme React frontend aur Express/MongoDB backend hai.


=> Is project me kya he : 
- `client/` : React app (Vite se banaya gaya)
- `server/` : Express server jo MongoDB se connect hota hai
- Admin dashboard jahan products aur users manage kiye ja sakte hain
- JWT login system se secure karein

how to run the file :
1. Backend start karo:
cd server
npm install
npm run start
2. Frontend start karo:
cd ../client
npm install
npm run dev

3. Browser mein Vite ka URL khol ke app use karo.

- MongoDB local pe `mongodb://localhost:27017/serverDB` se connect hota hai
- Backend default port `5000` pe chalega
- Admin pages dekhne ke liye admin user login hona chahiye

Project ka simple explanation :

Ye app basic e-commerce admin panel jaisa hai.
User register/login kar sakta hai, aur admin login karke:

- products add/update/delete kar sakta hai
- users list aur manage kar sakta hai

