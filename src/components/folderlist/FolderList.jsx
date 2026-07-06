import FolderItem from "../folderitem/FolderItem.jsx";
import {useEffect, useState} from "react";
import getResponse from "../../response.js";
import './folderlist.scss'

//Тут я бы сделал запрос при клике на папку а не 1 общий но я манал это делать с json server переписывать апи и компоненты

const FolderList = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await getResponse("http://localhost:3000/root");
                setData(result);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [])
    return (
        <div className="container">
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>Error: {error.message}</p>
            ) : (
                <FolderItem title="./" children={data}/>
            )}
        </div>
    )
}

export default FolderList