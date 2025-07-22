import { useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowDown, ArrowUp } from "lucide-react";

interface ProductItem {
  id: string;
  name: string;
  quantity: number;
  category: string;
  trend?: "up" | "down";
}

interface TopProductsTableProps {
  data: ProductItem[];
  maxItems?: number;
}

const TopProductsTable = ({ data, maxItems = 10 }: TopProductsTableProps) => {
  // Ordenar e limitar os dados
  const tableData = useMemo(() => {
    return [...data]
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, maxItems);
  }, [data, maxItems]);

  // Calcular o total de vendas para as porcentagens
  const totalSold = useMemo(() => {
    return data.reduce((sum, item) => sum + item.quantity, 0);
  }, [data]);

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Produto</TableHead>
            <TableHead className="text-right">Quantidade</TableHead>
            <TableHead className="text-center">Categoria</TableHead>
            <TableHead className="text-right">% do Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">
                {product.name}
                {product.trend && (
                  <span className="ml-2">
                    {product.trend === "up" ?
                      <ArrowUp className="inline h-4 w-4 text-green-500" /> :
                      <ArrowDown className="inline h-4 w-4 text-red-500" />}
                  </span>
                )}
              </TableCell>
              <TableCell className="text-right">{product.quantity.toLocaleString()}</TableCell>
              <TableCell className="text-center">
                <span className={`px-2 py-1 rounded-full text-xs font-medium
                  ${product.category === 'A' ? 'bg-purple-100 text-purple-800' : 
                    product.category === 'B' ? 'bg-green-100 text-green-800' : 
                    'bg-yellow-100 text-yellow-800'}`}>
                  {product.category}
                </span>
              </TableCell>
              <TableCell className="text-right">
                {totalSold > 0 ? `${Math.round((product.quantity / totalSold) * 100)}%` : '0%'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TopProductsTable;
