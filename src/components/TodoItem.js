function TodoItem({ tache, changerEtat, supprimerTache }) {

  return (

    <li>

      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />

      <span
        style={{
          textDecoration: tache.terminee
            ? 'line-through'
            : 'none'
        }}
      >

        {tache.texte}

      </span>

      <button onClick={() => supprimerTache(tache.id)}>
        X
      </button>

    </li>

  );
}

export default TodoItem;