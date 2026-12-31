import type { DxChartTypes } from 'devextreme-angular/ui/chart';
import { Component } from '@angular/core';
import { DxChartModule } from 'devextreme-angular';
import { registerGradient } from 'devextreme-angular/common/charts';
import { formatNumber } from 'devextreme/localization';

@Component({
  selector: 'app-root',
  imports: [DxChartModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  chartData = [
    { month: 'January', targetSpend: 12000, actualSpend: 9500 },
    { month: 'February', targetSpend: 15500, actualSpend: 16500 },
    { month: 'March', targetSpend: 13500, actualSpend: 12000 },
    { month: 'April', targetSpend: 16000, actualSpend: 14000 },
    { month: 'May', targetSpend: 17000, actualSpend: 18500 },
    { month: 'June', targetSpend: 20000, actualSpend: 17500 },
    { month: 'July', targetSpend: 14500, actualSpend: 11000 },
    { month: 'August', targetSpend: 21000, actualSpend: 22500 },
    { month: 'September', targetSpend: 19000, actualSpend: 18000 },
    { month: 'October', targetSpend: 22000, actualSpend: 25000 },
    { month: 'November', targetSpend: 16000, actualSpend: 14500 },
    { month: 'December', targetSpend: 25000, actualSpend: 27000 },
  ];

  chartGradient = registerGradient('linear', {
    colors: [{
      offset: '20%',
      color: '#dee4ff',
    }, {
      offset: '90%',
      color: '#ffdeff',
    }],
  });

  // Type () => number (returned by calculateAverageSpend()) cannot be directly assigned to the value property of the dxi-chart-constant-line selector.
  averageSpend = this.calculateAverageSpend();

  calculateAverageSpend(): number {
    const sum = this.chartData.reduce((accumulator, { actualSpend }) => accumulator + actualSpend, 0);

    return sum / this.chartData.length;
  }

  customizeTooltip = (data: DxChartTypes.PointInfo): { text: string } => {
    // PointInfo is a union that includes range points without `value`; this chart has none
    const value = 'value' in data ? Number(data.value) : 0;
    if (data.seriesName === 'Budget') {
      return { text: formatNumber(value, 'currency') };
    }
    const isValueAboveAverage = value > this.averageSpend;
    if (isValueAboveAverage) {
      return { text: `${formatNumber(value, 'currency')}\n${formatNumber(value - this.averageSpend, 'currency')} above average spending.` };
    }

    return { text: `${formatNumber(value, 'currency')}\n${formatNumber(this.averageSpend - value, 'currency')} below average spending.` };
  };
}
