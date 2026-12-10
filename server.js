
const mysql=require("mysql2")
const express=require("express")
const path=require("path")
const app=express()
app.use(express.json())
app.use(express.static("public"))
app.use(express.urlencoded())
const conn=mysql.createConnection({
	host:"localhost",
	user:"root",
	password:"",
	database:"apartiment_rental"
})
app.get("/people",(req,res)=>{
	res.sendFile(path.join(__dirname,"people.html"))
})
app.post("/process1",(req,res)=>{
	sql="insert into users values(null,?,?,?)";
	user_name=req.body.txt1; pass=req.body.txt2; p_no=req.body.txt3;
	conn.query(sql,[user_name,pass,p_no],(err,result)=>{
		if(err)
			return `error is ${err}`
		res.send(result.affectedRows==1?`inserted success`:`failed`)
		
	})
	conn.end();
})
app.get("/loadData",(req,res)=>{
	sql="select * from users order by p_no desc limit 10";
	conn.query(sql,(err,result)=>{
		if(err)
			return res.json({'msg':`error is ${err}`})
		res.json(result)
	})
})
// app.get("/person",(req,res)=>{
// 	res.sendFile(path.join(__dirname,"person.html"))
// })

// app.post("/process",(req,res)=>{
// 	name=req.body.txt1
// 	tell=req.body.txt2
// 	sex=req.body.sex 
// 	nation=req.body.nation 
// 	if(sex==="Male")
// 	res.send(`Hello <b> sir: ${name}</b> i saw your nation <b>${nation}</b> i will contact you <b>${tell}</b>`)
// 	else
// 		res.send(`Hello <b> Madam: ${name}</b> i saw your nation <b>${nation}</b> i will contact you <b>${tell}</b>`)
// })
// app.get("/page1",(req,res)=>{
// 	res.send(`<h1>Hello world</h1>`)
// })
// app.get("/page2",(req,res)=>{
// 	res.sendFile(path.join(__dirname,"form.html"))
// })
// app.get("/process",(req,res)=>{
// 	name=req.query.txt1
// 	tell=req.query.txt2
// 	res.send(`Hi <b>${name}</b> i will call you <b>${tell}</b>`)
// })
app.listen(5000)
// import express module
// permission app
// prepare url: get/post
// listeneing port