export const CategoriesTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;

  const { name, value } = payload[0].payload;

  return (
    <div
      style={{
        background: 'white',
        padding: '6px 10px',
        borderRadius: 4,
        boxShadow: '0 0 6px rgba(0,0,0,0.15)',
        fontSize: 13,
      }}
    >
      {name}: {value}
    </div>
  );
};
