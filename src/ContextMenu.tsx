import { JSX } from 'react'

interface ContextMenuPosition {
  x: number;
  y: number;
}

interface ContextMenuItem {
  id: number;
  text: string;
}

interface ContextMenuProps {
  contextMenuPos: ContextMenuPosition;
  menuItems: ContextMenuItem[];
  contextMenuAction: () => void;
};

interface ContextMenuButtonProps {
  text: string;
  onHandleClick: () => void;
}

const ContextMenuButton = ({text, onHandleClick}: ContextMenuButtonProps) => {
  return (
    <button 
      type="button" 
      onClick={onHandleClick}
      className="text-left w-full px-4 py-2 hover:bg-[#E5F1F0] hover:text-black cursor-pointer"
    >
      {text}
    </button>
  )
}

export const ContextMenu = ({contextMenuPos, menuItems, contextMenuAction}: ContextMenuProps):JSX.Element => {
  return (
    <ul
      className="absolute bg-[#007366] rounded shadow-md z-50 text-sm text-white"
      style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
    > 
      {menuItems.map(item => (
        <li key={item.id} className="w-full">
          <ContextMenuButton text={item.text} onHandleClick={contextMenuAction} />
        </li>
      ))}
    </ul>
  )
}