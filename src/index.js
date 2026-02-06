const app = require("./app");
const conndectDB = require("./config/db")

conndectDB()

app.listen(process.env.PORT, ()=>{
    console.log("server started on PORT", process.env.PORT);
})