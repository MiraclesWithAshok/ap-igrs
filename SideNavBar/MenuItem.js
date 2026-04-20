import "./menuItem.css";
import "./sampleNav.css";
const MenuItem = ({ parent, path, openKey, setOpenKey }) => {
  const hasChildren = parent.children && parent.children.length > 0;
  const isOpen = openKey.startsWith(path);

  const handleClick = () => {
    // toggle open/close
    if (isOpen) setOpenKey("");
    else setOpenKey(path);
  };

  return (
    <li> 
      <div
        onClick={hasChildren ? handleClick : undefined}
        style={{ cursor: hasChildren ? "pointer" : "default" }}
      >
        {parent.name}{hasChildren&&(isOpen ? "−" : "+")}
      </div>

      {hasChildren && isOpen && (
        <ul>
          {parent.children.map((child, i) => (
            <MenuItem
              key={i}
              parent={child}
              path={`${path}-${i}`}
              openKey={openKey}
              setOpenKey={setOpenKey}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default MenuItem;
