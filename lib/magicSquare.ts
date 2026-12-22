export type MagicSquareResult = {
  order: number;
  cells: number[][];
  magicConstant: number;
  rowSums: number[];
  columnSums: number[];
  diagonalSums: [number, number];
  valid: boolean;
};

export function generateOddMagicSquare(order: number): number[][] {
  if (!Number.isInteger(order) || order < 3 || order > 15 || order % 2 === 0) {
    throw new RangeError('Order must be an odd integer from 3 through 15.');
  }

  const cells = Array.from({ length: order }, () => Array<number>(order).fill(0));
  let row = 0;
  let column = Math.floor(order / 2);

  for (let value = 1; value <= order * order; value += 1) {
    cells[row][column] = value;
    const nextRow = (row - 1 + order) % order;
    const nextColumn = (column + 1) % order;

    if (cells[nextRow][nextColumn] !== 0) {
      row = (row + 1) % order;
    } else {
      row = nextRow;
      column = nextColumn;
    }
  }

  return cells;
}

export function inspectMagicSquare(cells: number[][]): MagicSquareResult {
  const order = cells.length;
  if (order < 1 || cells.some(row => !Array.isArray(row) || row.length !== order)) {
    throw new TypeError('A magic square must be a non-empty square matrix.');
  }

  const flattened = cells.flat();
  if (flattened.some(value => !Number.isInteger(value)) ||
      new Set(flattened).size !== order * order ||
      flattened.some(value => value < 1 || value > order * order)) {
    throw new TypeError('A normal magic square must contain each integer from 1 through n² exactly once.');
  }

  const magicConstant = order * (order * order + 1) / 2;
  const rowSums = cells.map(row => row.reduce((sum, value) => sum + value, 0));
  const columnSums = Array.from({ length: order }, (_, column) =>
    cells.reduce((sum, row) => sum + row[column], 0)
  );
  const diagonalSums: [number, number] = [
    cells.reduce((sum, row, index) => sum + row[index], 0),
    cells.reduce((sum, row, index) => sum + row[order - 1 - index], 0)
  ];

  return {
    order,
    cells: cells.map(row => [...row]),
    magicConstant,
    rowSums,
    columnSums,
    diagonalSums,
    valid: [...rowSums, ...columnSums, ...diagonalSums].every(sum => sum === magicConstant)
  };
}

export function runMagicSquareExperiment(order: number): MagicSquareResult {
  return inspectMagicSquare(generateOddMagicSquare(order));
}
