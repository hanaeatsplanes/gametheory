kay so

idea

Event Purpose
expand Add child nodes to the tree
evaluate Assign a score to a leaf node
backpropagate Update a parent's minimax value
complete Highlight the selected move

basicallly thx gpt <3

i'm gona set these SSE's up

----

ok sooooo
the frontend is going to have THE FOLLOWING THINGS!!
- rules for the player's own moves
- connection to sse endpoin
- tree view!!


ummmmm
board encoding agrjkasldfhdslfhaf
um
ok okokokok

board can js be a 16 char string using w/b/.
moves are by indices 0-15
um a pass can just be -1 if you don't have any moves
frontend can give board, turn, and depth in url
turn will also be w/b

EVENTS EVENTS EVENTS (the fields basically)
- expand: id, parent, move, depth (root parent will js be -1 or smth)
- evaluate: id, score
- backpropagate: id, value
- complete: move, value

ofc each node is gonna need some sorta id or else like
"oh the score is 3"
"k cool for what node"
"i forgor"