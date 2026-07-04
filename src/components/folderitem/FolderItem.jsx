import FileItem from '../fileitem/FileItem.jsx';

import {useState, memo} from "react";
import openfolder from '../../assets/openfolder.png';
import closefolder from '../../assets/closefolder.png';
import './folderitem.scss';

const FolderItem = memo(({ title, children }) => {
    const [isOpened, setIsOpened] = useState(false);

    const onToggle = async () => {
        setIsOpened(!isOpened);
    }

    return (
        <li className="folderitem">
            <div className="folder-header" onClick={onToggle}>
                <img className="folder-icon" src={isOpened ? openfolder : closefolder} alt="folder-icon" />
                <div className="folder-name">{title}</div>
            </div>
            {isOpened && (
                <ul className="folder-content">
                    {Object.entries(children).map(([key, value]) => {
                        if(value.type === 'file') {
                            return <FileItem key={key} title={key} />;
                        } else if(value.type === 'folder') {
                            return <FolderItem key={key} title={key} children={value.children} />;
                        }
                    })}
                </ul>
            )}
        </li>
    );
});

export default FolderItem