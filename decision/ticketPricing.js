
function ticketPrice(age) {
    if (age <= 12) {
        return 10;
    } else if (age >= 13 && age <= 17) {
        return 15;
    } else {
        return 20;
    }
}

// Example usage
const age = 16;
console.log(`The ticket price is $${ticketPrice(age)}.`);

// Export for use in other modules
export default { ticketPrice };
