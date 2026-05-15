import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ColorOption {
  label: string;
  value: string;
  glow:  string;
}

@Component({
  selector:    'app-color-selector',
  standalone:  true,
  imports:     [CommonModule],
  templateUrl: './color-selector.component.html',
  styleUrls:   ['./color-selector.component.scss']
})
export class ColorSelectorComponent {

  colors: ColorOption[] = [
    { label: 'Rojo',     value: '#e53935', glow: 'rgba(229,57,53,0.6)'  },
    { label: 'Azul',     value: '#1e88e5', glow: 'rgba(30,136,229,0.6)' },
    { label: 'Verde',    value: '#43a047', glow: 'rgba(67,160,71,0.6)'  },
    { label: 'Amarillo', value: '#fdd835', glow: 'rgba(253,216,53,0.6)' },
  ];

  selectedColor: ColorOption | null = null;

  selectColor(color: ColorOption): void {
    this.selectedColor = color;
  }

  get boxBackground(): string {
    return this.selectedColor ? this.selectedColor.value : '#e8f5f0';
  }

  get boxGlow(): string {
    return this.selectedColor
      ? `0 0 60px 20px ${this.selectedColor.glow}, 0 0 120px 40px ${this.selectedColor.glow}`
      : '0 4px 32px rgba(0,0,0,0.18)';
  }

  get activeLabel(): string {
    return this.selectedColor ? this.selectedColor.label : 'Blanco';
  }

  isActive(color: ColorOption): boolean {
    return this.selectedColor?.label === color.label;
  }
}