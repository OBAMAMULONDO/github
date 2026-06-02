exports.calculateFee = (startTime, endTime) => {
  const rate = parseFloat(process.env.PARKING_RATE_PER_HOUR || '2.5');
  const hours = Math.max(1, Math.ceil((new Date(endTime) - new Date(startTime)) / 3_600_000));
  return +(hours * rate).toFixed(2);
};
