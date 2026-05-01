function Field({ value, onChange }) {
    return (
        <input type="number" id="amount" value={value} onChange={(e) => onChange(parseFloat(e.target.value) || 0)} class="border border-gray-300 focus:outline-none p-1 w-auto rounded-lg" />
    )
}

export default Field;  