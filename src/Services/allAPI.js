import commonApi from "./commonApi";
import SERVER_URL from "./server_url";


// api for add video
 export const addVideoAPI=async(reqBody)=>{

return await    commonApi("POST",`${SERVER_URL}/AllVideos`,reqBody)
}
// api for get all videos
export const getVideoAPI=async()=>{
    return await commonApi("GET" ,`${SERVER_URL}/AllVideos`,"")
}
// api for delete video
export const deleteVideoAPI=async(videoId)=>{
    return await commonApi("DELETE",`${SERVER_URL}/AllVideos/${videoId}`,"")
}
// api for save history
export const saveHistoryAPI=async(reqBody)=>{
       return await commonApi("POST",`${SERVER_URL}/History`,reqBody)
 
}
// api for get data into history(display history)
export const getHistoryAPI=async()=>{
           return await commonApi("GET",`${SERVER_URL}/History`,"")

}
//  api for Add Category
 export const addCategoryAPI=async(reqBody)=>{

return await    commonApi("POST",`${SERVER_URL}/Category`,reqBody)
 }
//  api getCategory

export const getCategoryAPI=async()=>{
           return await commonApi("GET",`${SERVER_URL}/Category`,"")

}

//  api for delete category
 export const deleteCategoryAPI=async(category_id)=>{
return await    commonApi("DELETE",`${SERVER_URL}/Category/${category_id}`,"")
 }
//   api for update category , backend
  
 export const updateCategoryAPI=async(category_id,reqBody)=>{
return await    commonApi("PUT",`${SERVER_URL}/Category/${category_id} `,reqBody)
 }
//   api for delete history 
 export const deleteHist=async(category_id,reqBody)=>{
return await    commonApi("PUT",`${SERVER_URL}/Category/${category_id} `,reqBody)
 }