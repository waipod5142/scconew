import { useEffect, useState } from 'react';
import axios from 'axios';
import { Item as Talk } from '@/lib/typeTalk';
import { Item as Stat } from '@/lib/typeStat';
import { Item as Prod } from '@/lib/typeProd';
import { http } from '@/lib/http';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels // Register the plugin
);

interface DateCount {
  [date: string]: {
    total: number;
    notPass: number;
    submission: number;
  };
}

interface DataSets {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    borderColor: string;
    hoverBorderColor: string;
    backgroundColor: string;
    hoverBackgroundColor: string;
    fill: boolean;
    tension: number;
    pointerBorderColor: string;
    pointerBorderWidth: number;
    pointterRadius: number;
  }>;
}

type Vehicle = Stat | Talk | Prod;

interface SubmissionProps {
  item: {
    id: string;
  };
}

const Chart = ({ item }: SubmissionProps) => {
  const [dataTr, setDataTr] = useState<Vehicle[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${http}${item.id.toLowerCase()}Tr_30`, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (res.status === 200 && res.data) {
          setDataTr(res.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [item]);

  const calculateData = (): DataSets[] => {
    const dateCounts: DateCount = {};

    dataTr.forEach((item) => {
      const date =
        new Date(item.date).toLocaleDateString() ===
        new Date().toLocaleDateString()
          ? `**${new Date(item.date).toLocaleDateString('en-GB')}**`
          : new Date(item.date).toLocaleDateString('en-GB');
      dateCounts[date] = dateCounts[date] || {
        total: 0,
        notPass: 0,
        submission: 0,
      };

      dateCounts[date].submission += 1;
      Object.entries(item).forEach(([key, value]) => {
        if (value === 'NotPass') {
          dateCounts[date].notPass += 1;
        }
        if (value === 'Pass' || value === 'NotPass') {
          dateCounts[date].total += 1;
        }
        console.log(key);
      });
    });

    const chartSubmission = {
      labels: Object.keys(dateCounts),
      datasets: [
        {
          label: 'no of submission',
          data: Object.values(dateCounts).map(({ submission }) => submission),
          borderColor: 'rgba(255, 206, 86, 0.5)',
          hoverBorderColor: 'rgba(255, 206, 86, 1)',
          backgroundColor: 'rgba(255, 206, 86, 0.2)',
          hoverBackgroundColor: 'rgba(255, 206, 86,0.4)',
          fill: true,
          tension: 0.4,
          pointerBorderColor: '#8884d8',
          pointerBorderWidth: 5,
          pointterRadius: 8,
        },
      ],
    };
    const chartDefect = {
      labels: Object.keys(dateCounts),
      datasets: [
        {
          label: '% Defect',
          data: Object.values(dateCounts).map(({ total, notPass }) =>
            parseFloat(((notPass / total) * 100).toFixed(1))
          ),
          borderColor: 'rgba(255, 99, 132, 0.5)',
          hoverBorderColor: 'rgba(255,99,132, 1)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          hoverBackgroundColor: 'rgba(255,99,132,0.4)',
          fill: true,
          tension: 0.4,
          pointerBorderColor: '#8884d8',
          pointerBorderWidth: 5,
          pointterRadius: 8,
        },
      ],
    };
    return [chartSubmission, chartDefect];
  };

  const chartData = calculateData();

  const options = {
    plugins: {
      datalabels: {
        align: 'end' as const,
        anchor: 'end' as const,
        color: '#444',
        // formatter: (value: number) => {
        //   return `${value}%`; // Format the label text
        // },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
    layout: {
      padding: {
        right: 10,
      },
    },
    responsive: true,
  };

  return (
    <div className="md:flex gap-4 md:w-465 items-center justify-center">
      <>
        {chartData
          .filter((dataSet) =>
            dataSet.datasets.some((dataset) => {
              // Calculate the sum, excluding null values by treating them as 0
              const sum = dataset.data.reduce(
                (acc, value) => acc + (value || 0),
                0
              );
              // Check if the sum is a number and more than 0
              return typeof sum === 'number' && sum > 0;
            })
          )
          .map((dataSet, index) => (
            <Line key={index} data={dataSet} options={options} />
          ))}
      </>
    </div>
  );
};

export default Chart;
