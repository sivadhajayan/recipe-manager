import axios from "axios";
import { data } from "react-router-dom";
import Category from "../components/Category";



const base_url="http://localhost:3001"


export const addvideoApi=async(data)=>{
    return await axios.post(`${base_url}/videos`,data)
}

export const addCategory=async(data)=>{
   return await axios.post(`${base_url}/category`,data)
}

export const getRecipes=async()=>{
    return await axios.get(`${base_url}/videos`)
}

export const getCategory=async()=>{
    return await axios.get(`${base_url}/category`)
}

export const deleteRecipes=async(id)=>{
    return await axios.delete(`${base_url}/videos/${id}`)
}

export const addHistory=async(data)=>{
    return await axios.post(`${base_url}/history`,data)
}

export const getHistory = async()=>{
    return await axios.get(`${base_url}/history`)
}

export const updateCategory=async(id,data)=>{
    return await axios.put(`${base_url}/category/${id}`,data)
}


export const deleteCategory = async(id) => {
  return await axios.delete(`${base_url}/category/${id}`)
}