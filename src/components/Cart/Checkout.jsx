import { useRef, useState } from "react";
import classes from "./Checkout.module.css";

const isEmpty = (value) => value.trim() === "";
const isFiveChars = (value) => value.trim().length === 5;

const Checkout = (props) => {
  const [formInputValidity, setFormInputValidity] = useState({
    name: true,
    street: true,
    city: true,
    postalCode: true,
  });

  const nameInputRef = useRef();
  const streetInputRef = useRef();
  const postalCodeInputRef = useRef();
  const cityInputRef = useRef();

  const confirmHandler = (event) => {
    event.preventDefault();

    const enteredName = nameInputRef.current.value;
    const enteredStreet = streetInputRef.current.value;
    const enteredPostalCode = postalCodeInputRef.current.value;
    const enteredCity = cityInputRef.current.value;

    const enteredNameIsValid = !isEmpty(enteredName);
    const enteredStreetIsValid = !isEmpty(enteredStreet);
    const enteredCityIsValid = !isEmpty(enteredCity);
    const enteredPostalCodeIsValid = isFiveChars(enteredPostalCode);

    setFormInputValidity({
      name: enteredNameIsValid,
      street: enteredStreetIsValid,
      city: enteredCityIsValid,
      postalCode: enteredPostalCodeIsValid,
    });

    const formIsValid =
      enteredNameIsValid &&
      enteredStreetIsValid &&
      enteredCityIsValid &&
      enteredPostalCodeIsValid;

    if (!formIsValid) {
      return;
    }
    props.onConfirm({
      name: enteredName,
      street: enteredStreet,
      city: enteredCity,
      postalCode: enteredPostalCode,
    });
  };

   const nameControlClasses = `${classes.control} ${
      formInputValidity.name ? "" : classes.invalid
    }`;
    const streetControlClasses = `${classes.control} ${
      formInputValidity.street ? "" : classes.invalid
    }`;
    const postalCodeControlClasses = `${classes.control} ${
      formInputValidity.postalCode ? "" : classes.invalid
    }`;
    const cityControlClasses = `${classes.control} ${
      formInputValidity.city ? "" : classes.invalid
    }`;

  return (
    <form
      className={`${classes.form} ${
        !formInputValidity.name ? classes.invalid : ""
      }`}
      
      onSubmit={confirmHandler}
    >
      <div className={nameControlClasses}>
        <label htmlFor="name">Your Name</label>
        <input type="text" id="text" ref={nameInputRef} />
        {!formInputValidity.name && (
          <p style={{ color: "red" }}>Please enter a valid name!</p>
        )}
      </div>
      <div className={streetControlClasses}>
        <label htmlFor="Street">Street</label>
        <input type="text" id="Street" ref={streetInputRef} />
        {!formInputValidity.street && (
          <p style={{ color: "red" }}>please enter a valid street!</p>
        )}
      </div>
      <div className={postalCodeControlClasses}>
        <label htmlFor="Street">Postal Code</label>
        <input type="text" id="postal" ref={postalCodeInputRef} />
        {!formInputValidity.postalCode && (
          <p style={{ color: "red" }}>
            please enter a valid postal code(5 characters long)!
          </p>
        )}
      </div>
      <div className={cityControlClasses}>
        <label htmlFor="Street">City</label>
        <input type="text" id="city" ref={cityInputRef} />
        {!formInputValidity.city && (
          <p style={{ color: "red" }}>please enter a valid city!</p>
        )}
      </div>
      <div className={classes.actions}>
        <button
          type="button"
          className={classes.button}
          onClick={props.onCancel}
        >
          cancel
        </button>
        <button className={classes["button--alt"]}>confirm</button>
      </div>
    </form>
  );
};

export default Checkout;
