import styles from "../styles/genericForm.module.css";

export function GenericForm({ inputs, onSubmit, btnText, cssClass, errorMsg }) {
  return (
    <div className={styles.formPage}>
      <form className={styles[cssClass]} onSubmit={onSubmit}>
        {inputs.map((input, index) => (
          <input
            key={index}
            name={input.name}
            placeholder={input.placeholder}
            type={input.type}
            required
          ></input>
        ))}
        {errorMsg && <p className={styles.errorText}>{errorMsg}</p>}
        <button type="submit" className={styles.formBtn}>
          {btnText}
        </button>
    
      </form>
    </div>
  );
}
