import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserTeamInfoService } from 'src/app/service/user-team-info.service';

@Component({
  selector: 'app-organization-info',
  templateUrl: './organization-info.component.html',
  styleUrls: ['./organization-info.component.scss']
})
export class OrganizationInfoComponent implements OnInit {
  organizationInfoForm!: FormGroup;
  positionsList: any;
  goalsList: any;
  saveloader: any = false;
  loader: any = false
  constructor(
    private fb: FormBuilder,
    private teaminfoservice: UserTeamInfoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.positionsList = [
      { name: 'Manager' },
      { name: 'Senior Manager' },
      { name: 'Developer' },
      { name: 'Senior Developer' },
      { name: 'Designer' },
      { name: 'Lead Designer' },
      { name: 'QA' },
      { name: 'QA Lead' },
      { name: 'Product Manager' },
      { name: 'Senior Product Manager' },
      { name: 'Team Lead' },
      { name: 'Tech Lead' },
      { name: 'Software Engineer' },
      { name: 'Senior Software Engineer' },
      { name: 'Marketing Specialist' },
      { name: 'Marketing Manager' },
      { name: 'Sales Executive' },
      { name: 'Sales Manager' },
      { name: 'Customer Support' },
      { name: 'Customer Support Manager' },
      { name: 'HR Manager' },
      { name: 'Senior HR Manager' },
      { name: 'Operations Manager' },
      { name: 'Senior Operations Manager' },
      { name: 'Business Analyst' },
      { name: 'Senior Business Analyst' },
      { name: 'Content Writer' },
      { name: 'Senior Content Writer' },
      { name: 'Project Manager' },
      { name: 'Senior Project Manager' },
      { name: 'Chief Technology Officer (CTO)' },
      { name: 'Chief Marketing Officer (CMO)' },
      { name: 'Chief Operating Officer (COO)' },
      { name: 'Chief Financial Officer (CFO)' },
      { name: 'Chief Executive Officer (CEO)' },
      { name: 'Chief Information Officer (CIO)' },
      { name: 'Chief Data Officer (CDO)' },
      { name: 'Chief Product Officer (CPO)' },
      { name: 'Chief Human Resources Officer (CHRO)' },
      { name: 'Chief Customer Officer (CCO)' },
      { name: 'Chief Compliance Officer (CCO)' },
      { name: 'Chief Strategy Officer (CSO)' },
      { name: 'Chief Innovation Officer (CINO)' },
      { name: 'Chief Risk Officer (CRO)' },
      { name: 'Chief Experience Officer (CXO)' },
      { name: 'Vice President of Sales' },
      { name: 'Vice President of Marketing' }
    ];

    this.goalsList = [
      { name: 'Increase Revenue' },
      { name: 'Improve Efficiency' },
      { name: 'Expand Market' },
      { name: 'Enhance Customer Satisfaction' },
      { name: 'Reduce Costs' },
      { name: 'Increase Market Share' },
      { name: 'Improve Product Quality' },
      { name: 'Enhance Brand Awareness' },
      { name: 'Strengthen Team Collaboration' },
      { name: 'Achieve Sales Targets' },
      { name: 'Expand Customer Base' },
      { name: 'Improve Product Innovation' },
      { name: 'Increase Customer Retention' },
      { name: 'Enhance Digital Presence' },
      { name: 'Streamline Operations' },
      { name: 'Foster Innovation' },
      { name: 'Develop New Revenue Streams' },
      { name: 'Improve Employee Engagement' },
      { name: 'Enhance Customer Loyalty' },
      { name: 'Improve Time-to-Market' },
      { name: 'Increase Operational Scalability' },
      { name: 'Enhance Cybersecurity' },
      { name: 'Improve Cross-Department Collaboration' },
      { name: 'Boost Lead Generation' },
      { name: 'Increase Conversion Rates' },
      { name: 'Improve Sales Funnel Efficiency' },
      { name: 'Expand Sales Channels' },
      { name: 'Enhance Sales Training Programs' },
      { name: 'Optimize Pricing Strategies' },
      { name: 'Enhance Sales Forecasting Accuracy' },
      { name: 'Increase Upselling and Cross-selling' },
      { name: 'Improve Sales Process Automation' },
      { name: 'Expand Global Sales Presence' },
      { name: 'Reduce Sales Cycle Time' },
      { name: 'Strengthen Customer Relationships' },
      { name: 'Increase Repeat Sales' },
      { name: 'Improve Sales Team Productivity' }
    ];






    this.initializeForm();
    this.retriveInfo()
  }

  initializeForm(data?: any): void {
    this.organizationInfoForm = this.fb.group({
      position: [data?.position || '', Validators.required],
      responsibilities: [data?.responsibility || '', Validators.required],
      goals: [data?.goals || '', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.organizationInfoForm.valid) {
      const formData = this.organizationInfoForm.value;
      console.log('Form Data:', formData);
      // Add your form submission logic here
      this.saveInfo(formData)
    } else {
      console.log('Form is invalid');
    }
  }



  saveInfo(formData: any) {
    this.saveloader = true;
    const payload =
    {
      position: formData.position,
      responsibility: formData.responsibilities,
      goals: formData?.goals
    }

    this.teaminfoservice.saveTeamInfo(payload).subscribe((res: any) => {
      this.saveloader = false
      if (res.code == 200) {
        this.teaminfoservice.UserDetailsCollectionSidebar(true, 'user-info-saved')
        this.router.navigateByUrl('/user-organization-info/explore')
      }

    })

  }
  retriveInfo(): void {
    this.loader = true;
    this.teaminfoservice.retriveTeamInfo().subscribe((res: any) => {
      this.loader = false;
      if (res.responseCodeJson.code === 200) {
        // Extract data from response
        const { position, responsibility, goals } = res.object;

        // Initialize form with retrieved data
        this.initializeForm({ position, responsibility, goals });
      }
    });
  }

}