import {memo} from "react";
import file from "../../assets/file.png"
import './fileitem.scss'

const FileItem = memo(({title}) => {
    return (
        <li className="fileitem">
            <div className="fileitem-image">
                <img src={file} alt="file" />
            </div>
            <div className="fileitem-content">
                <div className="fileitem-name">{title}</div>
            </div>
        </li>
    )
})

export default FileItem