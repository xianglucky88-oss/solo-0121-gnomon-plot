export function describeLines(lines) {
  return lines.map(line => ({ key: line.key, label: line.label, visible: line.pieces.length > 0, pieces: line.pieces.length,
    length: line.pieces.reduce((total, piece) => total + piece.slice(1).reduce((sum, point, i) => sum + Math.hypot(point[0]-piece[i][0], point[1]-piece[i][1]), 0), 0),
  }));
}
