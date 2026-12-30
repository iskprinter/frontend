import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSelectChange, MatSelect } from '@angular/material/select';
import { MatTableDataSource, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow } from '@angular/material/table';

import { RecommendedTrade } from 'src/app/entities/RecommendedTrade';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { IskprinterApiService } from 'src/app/services/iskprinter-api/iskprinter-api.service';
import { RequestInformerService } from 'src/app/services/request-informer/request-informer.service';
import { LocalStorageService } from 'src/app/services/local-storage/local-storage.service';
import { Region } from 'src/app/entities/Region';
import { System } from 'src/app/entities/System';
import { Station } from 'src/app/entities/Station';
import { Structure } from 'src/app/entities/Structure';
import { Observable } from 'rxjs';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Trade } from 'src/app/entities/Trade';
import { Character } from 'src/app/entities/Character';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption } from '@angular/material/autocomplete';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatCard, MatCardContent } from '@angular/material/card';
import { AsyncPipe } from '@angular/common';

function byName(a: { name?: string }, b: { name?: string }): number {
  return (a.name ?? '').localeCompare(b.name ?? '');
}

@Component({
    selector: 'app-station-trading',
    templateUrl: './station-trading.component.html',
    styleUrls: ['./station-trading.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule, ReactiveFormsModule, MatFormField, MatLabel, MatSelect, MatOption, MatButton, MatProgressSpinner, MatCard, MatCardContent, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatPaginator, AsyncPipe]
})
export class StationTradingComponent implements OnInit {

  disableRecommendTradeButton = false;

  regionSelect = new FormControl<number | undefined>({ value: undefined, disabled: true }, { nonNullable: true });
  systemSelect = new FormControl<number | undefined>({ value: undefined, disabled: true }, { nonNullable: true });
  stationSelect = new FormControl<number | undefined>({ value: undefined, disabled: true }, { nonNullable: true });
  structureSelect = new FormControl<number | undefined>({ value: undefined, disabled: true }, { nonNullable: true });
  stationTradingForm = new FormGroup({
    regionSelect: this.regionSelect,
    systemSelect: this.systemSelect,
    stationSelect: this.stationSelect,
    structureSelect: this.structureSelect,
  });

  @ViewChild('recommendedTradePaginator') recommendedTradePaginator!: MatPaginator;

  recommendedTrades = new MatTableDataSource<RecommendedTrade>([]);
  trades?: MatTableDataSource<Trade>;
  status?: string;

  regions: Region[] = [];
  systems: System[] = [];
  stations: Station[] = [];
  structures: Structure[] = [];

  displayedRecommendedTradeColumns: string[] = [
    'dateCreated',
    'typeName',
    'volume',
    'buyPrice',
    'sellPrice',
    // 'feesPerUnit',
    'profit',
  ];
  displayedTradeColumns: string[] = [
    'typeName',
    'buyVolume',
    'averageBuyPrice',
    'sellVolume',
    'averageSellPrice',
    'profit',
  ];

  constructor(
    public authenticatorService: AuthenticatorService,
    public iskprinterApiService: IskprinterApiService,
    public requestInformer: RequestInformerService,
    public localStorage: LocalStorageService,
  ) { }

  ngOnInit() {
    this._getRegions().subscribe({
      next: (regions) => this.regions = regions.sort((r1, r2) => r1.name.localeCompare(r2.name)),
      complete: () => this.regionSelect.enable(),
    });
    this._getRecommendedTrades().subscribe({
      next: (recommendedTrades) => {
        this.recommendedTrades = new MatTableDataSource(
          recommendedTrades
            .map((recommendedTrade) => new RecommendedTrade(
              recommendedTrade.characterId,
              recommendedTrade.dateCreated,
              recommendedTrade.recommendedTradeId,
              recommendedTrade.status,
              recommendedTrade.action,
              recommendedTrade.state,
              recommendedTrade.typeId,
              recommendedTrade.typeName,
            ))
            .sort((t1, t2) => new Date(t2.dateCreated).getTime() - new Date(t1.dateCreated).getTime())
        );
        this.recommendedTrades.paginator = this.recommendedTradePaginator;
      }
    });
  }

  onRegionSelected(event: MatSelectChange) {
    const regionId = this.regionSelect.value;
    if (regionId === undefined) {
      return;
    }
    return this._getSystems(regionId).subscribe({
      next: (systems) => {
        this.systems = systems.sort(byName);
        this.stations = [];
        this.stationSelect.setValue(undefined);
        this.structures = [];
        this.structureSelect.setValue(undefined);
      },
      complete: () => this.systemSelect.enable(),
    });
  }

  async onSystemSelected(event: MatSelectChange) {
    const systemId = this.systemSelect.value;
    this._getStations({ systemId }).subscribe({
      next: (stations) => {
        this.stationSelect.setValue(undefined);
        this.stations = stations.sort(byName);
      },
      complete: () => this.stationSelect.enable(),
    });
    this._getStructures({ systemId }).subscribe({
      next: (structures) => {
        this.structureSelect.setValue(undefined);
        this.structures = structures.sort(byName);
      },
      complete: () => this.structureSelect.enable(),
    });
  }

  onStationSelected(event: MatSelectChange) {
    this.structureSelect.setValue(undefined);
  }

  onStructureSelected(event: MatSelectChange) {
    this.stationSelect.setValue(undefined);
  }

  useCurrentLocation() {
    return this._getCharacters().subscribe((characters) => {
      const location = characters[0]?.location;
      if (!location) {
        console.error('Unable to determine the location of the character.');
        return;
      }

      // Set the region and system
      this.regionSelect.setValue(location.regionId);
      this._getSystems(location.regionId).subscribe({
        next: (systems) => {
          this.systems = systems.sort(byName);
          this.systemSelect.setValue(location.systemId);
          this.systemSelect.enable();
        }
      });

      // Set the station or structure
      const stationId = location.station_id;
      if (stationId) {
        this.structureSelect.setValue(undefined);
        this._getStation(stationId).subscribe({
          next: (station) => {
            this.stations = [station];
            this.stationSelect.setValue(stationId);
            this.stationSelect.enable();
          }
        });
      }
      const structureId = location.structure_id;
      if (structureId) {
        this.stationSelect.setValue(undefined);
        this._getStructure(structureId).subscribe((structure) => {
          this.structures = [structure];
          this.structureSelect.setValue(structureId);
          this.structureSelect.enable();
        });
      }
    });
  }

  async createRecommendedTrade(): Promise<void> {
    const stationId = this.stationSelect.value;
    const structureId = this.structureSelect.value;
    if (!stationId && !structureId) {
      throw new Error('Location needs to be set.');
    }
    this.disableRecommendTradeButton = true;
    this._createRecommendedTrade({ stationId, structureId }).subscribe({
      error: (err) => {
        this.disableRecommendTradeButton = false;
      },
      next: (recommendedTrade) => {
        this.status = recommendedTrade.status;
        const interval = setInterval(() => {

          this._getRecommendedTrade(recommendedTrade.recommendedTradeId).subscribe({
            error: (err) => {
              this.status = recommendedTrade.status;
              clearInterval(interval);
              console.error(err);
            },
            next: (recommendedTrade) => {
              this.status = recommendedTrade.status;

              if (recommendedTrade.status === 'Complete') {
                this.disableRecommendTradeButton = false;
                clearInterval(interval);

                this.recommendedTrades = new MatTableDataSource([
                  recommendedTrade,
                  ...this.recommendedTrades.data,
                ]
                  .map((recommendedTrade) => new RecommendedTrade(
                    recommendedTrade.characterId,
                    recommendedTrade.dateCreated,
                    recommendedTrade.recommendedTradeId,
                    recommendedTrade.status,
                    recommendedTrade.action,
                    recommendedTrade.state,
                    recommendedTrade.typeId,
                    recommendedTrade.typeName,
                  ))
                  .sort((t1, t2) => new Date(t2.dateCreated).getTime() - new Date(t1.dateCreated).getTime())
                );
                this.recommendedTrades.paginator = this.recommendedTradePaginator;
                this.recommendedTrades.paginator.pageIndex = 1;
              }

            }
          });
        }, 4000);
      }
    });
  }

  // Get past trades
  // const characterId = this.authenticatorService.getCharacterFromToken().characterId;
  // this.authenticatorService.withIskprinterReauth((accessToken) => {
  //   return this.iskprinterApiService.getCharacterTrades(accessToken, characterId);
  // }).subscribe({
  //   next: (trades) => this.trades = new MatTableDataSource(trades.sort((t1, t2) => {
  //     const t1Profit = (t1.sellVolume * t1.averageSellPrice - t1.buyVolume * t1.averageBuyPrice);
  //     const t2Profit = (t2.sellVolume * t2.averageSellPrice - t2.buyVolume * t2.averageBuyPrice);
  //     return t2Profit - t1Profit;
  //   }))
  // });
  // }

  _createRecommendedTrade({ stationId, structureId }: { stationId?: number, structureId?: number }): Observable<RecommendedTrade> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.createRecommendedTrade(accessToken, { stationId, structureId });
    });
  }

  _getCharacters(): Observable<Character[]> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.getCharacters(accessToken);
    });
  }

  _getRecommendedTrade(recommendedTradeId: string): Observable<RecommendedTrade> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.getRecommendedTrade(accessToken, recommendedTradeId);
    });
  }

  _getRecommendedTrades(): Observable<RecommendedTrade[]> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.getRecommendedTrades(accessToken);
    });
  }

  _getRegions({ systemId }: { systemId?: number } = {}): Observable<Region[]> {
    return this.iskprinterApiService.getRegions({ systemId });
  }

  _getStation(stationId: number): Observable<Station> {
    return this.iskprinterApiService.getStation(stationId);
  }

  _getStations({ systemId }: { systemId?: number } = {}): Observable<Station[]> {
    return this.iskprinterApiService.getStations({ systemId });
  }

  _getStructure(structureId: number): Observable<Structure> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.getStructure(accessToken, structureId);
    });
  }

  _getStructures({ systemId }: { systemId?: number } = {}): Observable<Structure[]> {
    return this.authenticatorService.withIskprinterReauth((accessToken) => {
      return this.iskprinterApiService.getStructures(accessToken, { systemId });
    });
  }

  _getSystems(regionId: number): Observable<System[]> {
    return this.iskprinterApiService.getSystems(regionId);
  }

}
