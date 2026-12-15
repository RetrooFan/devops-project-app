import express from 'express';

export const app = express();

let counter = 0;

app.get('/', (req, res) => {
  const line1 = `Hello, '${process.env.NODE_ENV}' World!`;
  const line2 = 'HOSTNAME: ' + process.env.HOSTNAME;
  const line3 = 'COUNTER:  ' + counter++;

  res.type('text/plain');
  res.send(line1 + '\n\n' + line2 + '\n' + line3);
});

if (process.env.npm_lifecycle_event !== 'test') {
  app.listen(3000, () => {
    console.log('Server is running on port 3000!');
  });
}
