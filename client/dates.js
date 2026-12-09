// today as yyyy-mm-dd in the user's own timezone, for date inputs
export const todayInputValue = () => new Date().toLocaleDateString('en-CA');

// saved dates are stored at midnight utc, the first 10 characters are the day
export const toInputValue = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

// show the stored day without timezone shifting it
export const formatDate = (isoDate) => new Date(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
});
