function BookingForm() {
  return (
    <section>
      <h2>Book a Table</h2>

      <form>
        <label htmlFor="date">Choose Date</label>
        <input id="date" type="date" required />

        <label htmlFor="time">Choose Time</label>
        <select id="time">
          <option>17:00</option>
          <option>18:00</option>
        </select>

        <label htmlFor="guests">Number of Guests</label>
        <input
          id="guests"
          type="number"
          min="1"
          max="10"
          required
        />

        <label htmlFor="occasion">Occasion</label>
        <select id="occasion">
          <option>Birthday</option>
          <option>Anniversary</option>
        </select>

        <button type="submit">
          Reserve Table
        </button>
      </form>
    </section>
  );
}

export default BookingForm;