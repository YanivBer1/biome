/* should generate diagnostics */
const Greeting = () => (
  // Shown on the home page
  <p>Hello</p>
);

const SameLineComment = () => ( // Shown on the home page
  <p>Hello</p>
);

const CommentBeforeParen = () => // Shown on the home page
  (
    <p>Hello</p>
  );

const ObjectReturn = () => (
  // object
  { a: <p>Hello</p> }
);

const NewlineNoParen = () =>
  <p>Hello</p>;
