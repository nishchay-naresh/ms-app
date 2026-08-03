import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FeatureFlagListComponent } from './feature-flag-list.component';
import { FeatureFlagService } from '../../services/feature-flag.service';

describe('FeatureFlagListComponent', () => {
  let fixture: ComponentFixture<FeatureFlagListComponent>;
  let component: FeatureFlagListComponent;
  let featureFlagService: jasmine.SpyObj<FeatureFlagService>;

  beforeEach(async () => {
    featureFlagService = jasmine.createSpyObj<FeatureFlagService>('FeatureFlagService', [
      'getAll',
      'getAvailableTenantIds',
      'getSelectedTenantId',
      'setSelectedTenantId',
      'getById',
      'create',
      'updateById',
      'deleteById'
    ]);

    featureFlagService.getAll.and.returnValue(of([]));
    featureFlagService.getAvailableTenantIds.and.returnValue(['base', 'AA', 'IFR']);
    featureFlagService.getSelectedTenantId.and.returnValue('AA');

    await TestBed.configureTestingModule({
      imports: [FeatureFlagListComponent],
      providers: [{ provide: FeatureFlagService, useValue: featureFlagService }]
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureFlagListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders the tenant selector with all configured tenant ids', () => {
    const select: HTMLSelectElement | null = fixture.nativeElement.querySelector('select[name="selectedTenantId"]');

    expect(select).not.toBeNull();
    expect(select?.options.length).toBe(3);
    expect(Array.from(select?.options ?? []).map((option) => option.text)).toEqual(['base', 'AA', 'IFR']);
  });

  it('defaults new feature flags to the selected tenant id', () => {
    component.addFeatureFlag();

    expect(component.createForm?.tenantId).toBe('AA');
    expect(component.createForm?.companyId).toBe('AA');
  });

  it('updates the selected tenant and reloads feature flags when the dropdown changes', () => {
    featureFlagService.getAll.calls.reset();
    component.selectedTenantId = 'IFR';

    component.onTenantChange();

    expect(featureFlagService.setSelectedTenantId).toHaveBeenCalledWith('IFR');
    expect(featureFlagService.getAll).toHaveBeenCalled();
  });
});

