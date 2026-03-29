const express = require('express')

//we have one funcitn in express so defining to the app variale inbelow
const app = express()



app.get('/',function(request,response){
    response.send("hello world")
})
//now we needs to mention one port to listen

app.listen(8082)