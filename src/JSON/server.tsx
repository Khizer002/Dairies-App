import { createServer } from "miragejs"
import dairies from "./Dairy.json"

export function makeserver(){
    const server=createServer({
        routes (){
            this.namespace="api",
            this.get("/fetchDairies",()=>{
                return dairies
            })
        }
    })
    return server
}