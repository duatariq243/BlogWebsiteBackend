import express from "express";
import bodyParser from "body-parser";
import methodOverride from "method-override"

const app = express();
const port = 3000;
const post = [];


app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.use(methodOverride("_method"));


app.use((req , res, next)=>{
    const newDate = new Date();
    res.locals.year = newDate.getFullYear();
    next();
   
});


app.get("/" , (req,res)=>{
  res.render("index.ejs",{
    post :post

  });

});

app.get("/new" ,(req,res)=>{
    res.render("new.ejs");
});


app.post("/new", (req,res)=>{
    const newPost = {
        title: req.body.title,
        content: req.body.content
    }
    post.push(newPost);
    res.redirect("/");
});


app.get("/post/:id", (req,res)=>{

    const postID = req.params.id;      
    const posts = post[postID];        

    if(posts){
        res.render("post.ejs", { post: posts });
    }
    else{
        res.send("post not found");
    }

});

app.get("/post/:id/edit" , (req,res)=>{

    const postID = req.params.id;      
    const posts = post[postID];        

    if(posts){
        res.render("edit.ejs", { post: posts , id:postID});
    }
    else{
        res.send("post not found");
    }


})



app.put("/post/:id",(req,res)=>{
    const postID = req.params.id;      
    const posts = post[postID]; 

       if(posts){
          posts.title = req.body.title;
    posts.content = req.body.content;
    res.redirect("/");
    
    }
    else{
        res.send("post not found");
    }

    
})

app.delete("/post/:id" ,(req,res)=>{

     const postID = req.params.id;      
    const posts = post[postID]; 

    
       if(posts){
          post.splice(postID,1);
    
    res.redirect("/");
    
    }
    else{
        res.send("post not found");
    }


})

app.listen(port , ()=>{
    console.log(`app is running on ${port}`);
})