import axios from 'axios';


const API=axios.create({
baseURL:"http://localhost:8080/students"
})

export const calculateRequirement= async(studentData)=>{
    try{
        const response=await API.post("/calculate", studentData);
        return response.data;
    }catch{
        console.error("API Error (POST /calculate):", error);
        throw error;
    }
    }

export const getAllHistory=async()=>{

    try{
        const response=await API.get("/all")
        return response.data;
    }catch(error){
        console.error("API Error (GET /all):", error);
        throw error;
    }
}