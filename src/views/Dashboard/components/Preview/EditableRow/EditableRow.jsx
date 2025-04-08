const EditableRow = ({ name, value, onValueChange, isReadOnly, isPercentage, onPercentageChange,action,percentValue }) => {
  const handleChange = (e) => {
    const newValue = parseFloat(e.target.value);
    onValueChange(newValue, name);
  };

  const handlePercentageChange = (e) => {
    const newPercentage = parseFloat(e.target.value);
    onPercentageChange(newPercentage, name);
  };

  return (
    <div>
      ====
      <label>{name}:</label>
      <input
        type="number"
        value={value}
        onChange={handleChange}
        readOnly={isReadOnly}
      />
      {isPercentage && !isReadOnly && (
        <>
          <label>%:</label>
          <span>{percentValue || 'sin porcentaje'}</span>
          {/* <input
            type="number"
            placeholder="0%"
            value={percentValue}
            onChange={handlePercentageChange}
          /> */}
          <button onClick={action}>Añadir {name}</button>
        </>
      )}
    </div>
  );
};

export default EditableRow