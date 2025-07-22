import { useEffect, useState } from 'react';
import { ChevronUp, CupSoda, DollarSign, Percent, ShoppingCart, Store, Timer, Users } from 'lucide-react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import StatCard from '@/components/Dashboard/StatCard';
import BarChart from '@/components/Dashboard/BarChart';
import LineChart from '@/components/Dashboard/LineChart';
import TopProductsTable from '@/components/Dashboard/TopProductsTable';
import ChartCard from '@/components/Dashboard/ChartCard';
import CategoryDistributionCard from '@/components/Dashboard/CategoryDistributionCard';
import { Card } from '@/components/ui/card';

// Tipos para os dados
interface SalesData {
  date: string;
  revenue: number;
}

interface ProductData {
  itemName: string;
  totalQuantitySold: number;
  abcCategory: string;
}

interface CategoryData {
  name: string;
  value: number;
}

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Estados para os diferentes tipos de dados
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [topProducts, setTopProducts] = useState<ProductData[]>([]);
  const [categoryDistribution, setCategoryDistribution] = useState<CategoryData[]>([]);

  // Carrega dados simulados
  useEffect(() => {
    // Simulando chamada de API
    setTimeout(() => {
      // Dados simulados - em produção, viria da API

      // Dados de vendas dos últimos 7 dias
      const dummySales: SalesData[] = [
        { date: '15/06', revenue: 3450 },
        { date: '16/06', revenue: 3150 },
        { date: '17/06', revenue: 3680 },
        { date: '18/06', revenue: 3510 },
        { date: '19/06', revenue: 3940 },
        { date: '20/06', revenue: 4450 },
        { date: '21/06', revenue: 4180 },
      ];

      // Dados dos produtos mais vendidos
      const dummyProducts: ProductData[] = [
        { itemName: 'Açaí Tradicional 500ml', totalQuantitySold: 186, abcCategory: 'A' },
        { itemName: 'Açaí com Morango 500ml', totalQuantitySold: 132, abcCategory: 'A' },
        { itemName: 'Açaí com Banana 300ml', totalQuantitySold: 115, abcCategory: 'A' },
        { itemName: 'Açaí com Granola 500ml', totalQuantitySold: 98, abcCategory: 'B' },
        { itemName: 'Mix de Frutas com Açaí', totalQuantitySold: 87, abcCategory: 'B' },
        { itemName: 'Smoothie de Açaí', totalQuantitySold: 76, abcCategory: 'B' },
        { itemName: 'Açaí Tradicional 300ml', totalQuantitySold: 63, abcCategory: 'C' },
        { itemName: 'Açaí com Nutella 500ml', totalQuantitySold: 59, abcCategory: 'C' },
      ];

      // Distribuição por categoria de produtos
      const dummyCategories: CategoryData[] = [
        { name: 'Açaí Tradicional', value: 45 },
        { name: 'Açaí com Frutas', value: 35 },
        { name: 'Smoothies e Especiais', value: 20 },
      ];

      setSalesData(dummySales);
      setTopProducts(dummyProducts);
      setCategoryDistribution(dummyCategories);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Calcular alguns indicadores com base nos dados
  const totalRevenue = salesData.reduce((sum, day) => sum + day.revenue, 0);
  const averageDailyRevenue = totalRevenue / (salesData.length || 1);
  const totalProductsSold = topProducts.reduce((sum, product) => sum + product.totalQuantitySold, 0);

  // Calcular tendência de receita (comparando o último dia com o primeiro)
  const revenueTrend = salesData.length >= 2
    ? ((salesData[salesData.length - 1].revenue - salesData[0].revenue) / salesData[0].revenue) * 100
    : 0;

  return (
    <div className='container mx-auto px-4 py-6'>
      <DashboardHeader
        title='Dashboard da Franquia de Açaí'
        subtitle='Indicadores de saúde do negócio'
      />

      {/* Cards de Estatísticas para franquia de açaí */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
        <StatCard
          title='Faturamento Semanal'
          value={totalRevenue}
          valuePrefix='R$ '
          icon={DollarSign}
          trend={{ value: Math.round(revenueTrend), isPositive: revenueTrend > 0 }}
        />

        <StatCard
          title='Ticket Médio'
          value={22.5}
          valuePrefix='R$ '
          icon={ShoppingCart}
          trend={{ value: 3.8, isPositive: true }}
        />

        <StatCard
          title='Qtd. de Vendas'
          value={totalProductsSold}
          icon={CupSoda}
          trend={{ value: 5.7, isPositive: true }}
        />

        <StatCard
          title='Clientes/Dia'
          value={86}
          icon={Users}
          trend={{ value: 4.2, isPositive: true }}
        />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
        <StatCard
          title='Margem de Lucro'
          value={32.8}
          valueSuffix='%'
          icon={Percent}
          trend={{ value: 1.5, isPositive: true }}
        />

        <StatCard
          title='Taxa de Retorno'
          value={62}
          valueSuffix='%'
          icon={ChevronUp}
          trend={{ value: 2.3, isPositive: true }}
        />

        <StatCard
          title='Tempo Médio Preparo'
          value={4.2}
          valueSuffix=' min'
          icon={Timer}
          trend={{ value: 0.8, isPositive: false }}
        />

        <StatCard
          title='Unidades Ativas'
          value={8}
          icon={Store}
          trend={{ value: 0, isPositive: true }}
        />
      </div>

      {/* Gráfico de Faturamento (Linha) */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6'>
        <div className='lg:col-span-2'>
          <ChartCard title='Faturamento Diário'>
            <LineChart
              data={salesData.map(item => ({
                name: item.date,
                value: item.revenue,
              }))}
            />
          </ChartCard>
        </div>

        <div className='lg:col-span-1'>
          <CategoryDistributionCard
            title='Produtos por Categoria'
            data={categoryDistribution}
          />
        </div>
      </div>

      {/* Produtos Mais Vendidos (Gráfico de Barras) */}
      <div className='mb-6'>
        <ChartCard title='Produtos Mais Vendidos'>
          <BarChart data={topProducts} maxItems={8} />
        </ChartCard>
      </div>

      {/* Tabela de Produtos Top */}
      <div className='mb-6'>
        <Card className='p-6'>
          <h2 className='text-xl font-semibold mb-4'>Produtos em Destaque</h2>
          <TopProductsTable
            data={topProducts.map((product, index) => ({
              id: index.toString(),
              name: product.itemName,
              quantity: product.totalQuantitySold,
              category: product.abcCategory,
              trend: Math.random() > 0.5 ? 'up' : 'down',
            }))}
          />
        </Card>
      </div>

      {/* Resumo e Recomendações */}
      <Card className='p-6 bg-muted/50'>
        <h2 className='text-xl font-semibold mb-4'>Saúde da Franquia</h2>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <div>
            <h3 className='text-lg font-medium mb-2'>Resumo de Desempenho</h3>
            <ul className='list-disc list-inside space-y-2 text-muted-foreground'>
              <li>O faturamento da semana foi de <b>R$ {totalRevenue.toLocaleString()}</b>, com crescimento
                de <b>{Math.abs(Math.round(revenueTrend))}%</b></li>
              <li>Margem de lucro média de <b>32.8%</b>, acima da média do setor (28%)</li>
              <li>O ticket médio de <b>R$ 22,50</b> apresentou crescimento de 3.8% em relação ao mês anterior</li>
              <li>A taxa de retorno de clientes de <b>62%</b> indica boa fidelização</li>
              <li>O tempo médio de preparo aumentou ligeiramente para <b>4.2 minutos</b></li>
            </ul>
          </div>

          <div>
            <h3 className='text-lg font-medium mb-2'>Recomendações</h3>
            <ul className='list-disc list-inside space-y-2 text-muted-foreground'>
              <li>Investir na promoção dos produtos <b>Açaí com Nutella</b> que apresentam alta margem de lucro</li>
              <li>Revisar processos operacionais para reduzir o tempo de preparo que aumentou 0.8%</li>
              <li>Expandir a oferta de produtos da categoria <b>Smoothies e Especiais</b> que tem demanda crescente</li>
              <li>Implementar programa de fidelidade para elevar ainda mais a taxa de retorno de clientes</li>
              <li>Considerar abertura de novas unidades baseado no desempenho atual das 8 unidades</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
