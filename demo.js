var http=require('http');
http.createServer(function(req,res){
    res.write("hello bk");
    res.end();

}).listen(8080);