import axios from "axios";


const apirm =axios.create(
    {
        baseURL:"https://rickandmortyapi.com/api/character"
    

    }
)

export default apirm