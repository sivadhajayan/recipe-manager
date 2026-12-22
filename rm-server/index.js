const jsonServer=require('json-server')


const rmServer=jsonServer.create()


const middleware=jsonServer.defaults()

const routes=jsonServer.router('db.json')

rmServer.use(middleware)
rmServer.use(routes)

const PORT=3001 || process.env.PORT

rmServer.listen(PORT,()=>{
    console.log('server Running At : '+ PORT);
    
})