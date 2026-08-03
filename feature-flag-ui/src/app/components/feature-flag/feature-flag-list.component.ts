import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateFeatureFlagRequest, FeatureFlag } from '../../models/feature-flag';
import { FeatureFlagService } from '../../services/feature-flag.service';
import { FeatureFlagTenantId } from '../../../environments/environment';

@Component({
  selector: 'app-feature-flag-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feature-flag-list.component.html',
  styleUrl: './feature-flag-list.component.css'
})
export class FeatureFlagListComponent implements OnInit {
  featureFlags: FeatureFlag[] = [];
  readonly tenantIds: FeatureFlagTenantId[];
  selectedTenantId: FeatureFlagTenantId;
  showCreateForm = false;
  createForm: CreateFeatureFlagRequest | null = null;
  showEditForm = false;
  editingFlag: FeatureFlag | null = null;
  editForm: FeatureFlag | null = null;
  showViewForm = false;
  viewForm: FeatureFlag | null = null;
  loading = false;
  actionLoading = false;
  errorMessage = '';
  successMessage = '';
  private readonly defaultAuditUser = 'UI_USER';
  private readonly defaultAuditTimestamp = '2026-07-29 10:11:35.936';

  constructor(private readonly featureFlagService: FeatureFlagService) {
    this.tenantIds = this.featureFlagService.getAvailableTenantIds();
    this.selectedTenantId = this.featureFlagService.getSelectedTenantId();
  }

  ngOnInit(): void {
    this.loadFeatureFlags();
  }

  loadFeatureFlags(): void {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.featureFlagService.getAll().subscribe({
      next: (data: FeatureFlag[]) => {
        this.featureFlags = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load feature flags. Verify backend is running at localhost:9020.';
        this.loading = false;
      }
    });
  }

  onTenantChange(): void {
    this.featureFlagService.setSelectedTenantId(this.selectedTenantId);
    this.syncCreateFormTenant();
    this.loadFeatureFlags();
  }

  viewFeatureFlag(flag: FeatureFlag): void {
    this.actionLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.featureFlagService.getById(flag.flagKey).subscribe({
      next: (data: FeatureFlag) => {
        this.viewForm = data;
        this.showViewForm = true;
        this.actionLoading = false;
      },
      error: () => {
        this.errorMessage = `Could not load feature flag with key ${flag.flagKey}.`;
        this.actionLoading = false;
      }
    });
  }

  closeViewFeatureFlag(): void {
    this.showViewForm = false;
    this.viewForm = null;
  }

  editFeatureFlag(flag: FeatureFlag): void {
    this.editingFlag = flag;
    this.editForm = { ...flag };
    this.showEditForm = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelEditFeatureFlag(): void {
    this.showEditForm = false;
    this.editingFlag = null;
    this.editForm = null;
  }

   submitEditFeatureFlag(): void {
     if (!this.editForm || !this.editingFlag) {
       return;
     }

     if (!this.editForm.flagValue) {
       this.errorMessage = 'Flag Value is required.';
       return;
     }

     this.actionLoading = true;
     this.errorMessage = '';
     this.successMessage = '';

     const payload: FeatureFlag = { ...this.editForm };
     this.featureFlagService.updateById(this.editingFlag.flagKey, payload).subscribe({
       next: (updatedFlag: FeatureFlag) => {
         this.featureFlags = this.featureFlags.map((item) =>
           item.flagKey === this.editingFlag!.flagKey ? updatedFlag : item
         );
         this.actionLoading = false;
         this.showEditForm = false;
         this.editingFlag = null;
         this.editForm = null;
         this.successMessage = `Feature flag ${updatedFlag.flagKey} updated.`;
       },
       error: () => {
          this.errorMessage = `Could not update feature flag with key ${this.editingFlag!.flagKey}.`;
         this.actionLoading = false;
       }
     });
   }

   deleteFeatureFlag(flag: FeatureFlag): void {
     if (!window.confirm(`Delete feature flag "${flag.flagKey}"?`)) {
       return;
     }

     this.actionLoading = true;
     this.errorMessage = '';
     this.successMessage = '';

     this.featureFlagService.deleteById(flag.flagKey).subscribe({
       next: () => {
         this.featureFlags = this.featureFlags.filter((item) => item.flagKey !== flag.flagKey);
         this.actionLoading = false;
         this.successMessage = `Feature flag ${flag.flagKey} deleted.`;
       },
       error: () => {
         this.errorMessage = `Could not delete feature flag with key ${flag.flagKey}.`;
         this.actionLoading = false;
       }
     });
   }

  addFeatureFlag(): void {
    this.showCreateForm = true;
    this.createForm = this.getDefaultCreateForm();
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelCreateFeatureFlag(): void {
    this.showCreateForm = false;
    this.createForm = null;
  }

  submitCreateFeatureFlag(): void {
    if (!this.createForm) {
      this.errorMessage = 'Create form is not available.';
      return;
    }

    if (!this.createForm.flagKey || !this.createForm.flagValue) {
      this.errorMessage = 'Flag Key and Flag Value are required.';
      return;
    }

    const payload: CreateFeatureFlagRequest = {
      ...this.createForm,
      createdBy: this.createForm.createdBy || this.defaultAuditUser,
      createdAt: this.createForm.createdAt || this.defaultAuditTimestamp,
      lastModifiedBy: this.createForm.lastModifiedBy || this.defaultAuditUser,
      lastModifiedAt: this.createForm.lastModifiedAt || this.defaultAuditTimestamp
    };

    this.actionLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.featureFlagService.create(payload).subscribe({
      next: (createdFlag: FeatureFlag) => {
        this.featureFlags = [createdFlag, ...this.featureFlags];
        this.showCreateForm = false;
        this.createForm = null;
        this.actionLoading = false;
        this.successMessage = `Feature flag ${createdFlag.flagKey} created.`;
      },
      error: () => {
        this.errorMessage = 'Could not create feature flag.';
        this.actionLoading = false;
      }
    });
  }

  private getDefaultCreateForm(): CreateFeatureFlagRequest {
    return {
      flagKey: '',
      flagValue: '',
      description: '',
      active: true,
      tenantId: this.selectedTenantId,
      companyId: this.selectedTenantId,
      createdBy: this.defaultAuditUser,
      createdAt: this.defaultAuditTimestamp,
      lastModifiedBy: this.defaultAuditUser,
      lastModifiedAt: this.defaultAuditTimestamp
    };
  }

  private syncCreateFormTenant(): void {
    if (!this.createForm) {
      return;
    }

    this.createForm.tenantId = this.selectedTenantId;
    this.createForm.companyId = this.selectedTenantId;
  }
}


