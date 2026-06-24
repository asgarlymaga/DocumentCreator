import React from 'react';
import { useForm, useFieldArray, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { resumeSchema, ResumeData } from '../types/resume';
import { cn } from '../lib/utils';

interface ResumeFormProps {
  onChange: (data: ResumeData) => void;
  initialData: ResumeData;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ onChange, initialData }) => {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResumeData>({
    resolver: zodResolver(resumeSchema),
    defaultValues: initialData,
    mode: 'onChange',
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control,
    name: 'experience',
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    control,
    name: 'education',
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    control,
    name: 'skills',
  });

  React.useEffect(() => {
    const subscription = watch((value) => {
      onChange(value as ResumeData);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <form className="space-y-8 p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto">
      {/* Personal Information */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              id="fullName"
              {...register('personalInfo.fullName')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
            {errors.personalInfo?.fullName && (
              <p className="mt-1 text-sm text-red-600">{errors.personalInfo.fullName.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              {...register('personalInfo.email')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
            {errors.personalInfo?.email && (
              <p className="mt-1 text-sm text-red-600">{errors.personalInfo.email.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input
              id="phone"
              {...register('personalInfo.phone')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
            {errors.personalInfo?.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.personalInfo.phone.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
            <input
              id="location"
              {...register('personalInfo.location')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
            {errors.personalInfo?.location && (
              <p className="mt-1 text-sm text-red-600">{errors.personalInfo.location.message}</p>
            )}
          </div>
          <div className="md:col-span-2">
            <label htmlFor="website" className="block text-sm font-medium text-gray-700">Website (Optional)</label>
            <input
              id="website"
              {...register('personalInfo.website')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="summary" className="block text-sm font-medium text-gray-700">Summary</label>
            <textarea
              id="summary"
              {...register('personalInfo.summary')}
              rows={4}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            />
            {errors.personalInfo?.summary && (
              <p className="mt-1 text-sm text-red-600">{errors.personalInfo.summary.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-bold text-gray-800">Experience</h2>
          <button
            type="button"
            onClick={() => appendExp({ company: '', position: '', location: '', startDate: '', endDate: '', description: '' })}
            className="flex items-center text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </button>
        </div>
        <div className="space-y-6">
          {expFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-md relative bg-gray-50">
              <button
                type="button"
                onClick={() => removeExp(index)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`exp-company-${index}`} className="block text-sm font-medium text-gray-700">Company</label>
                  <input
                    id={`exp-company-${index}`}
                    {...register(`experience.${index}.company`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div>
                  <label htmlFor={`exp-position-${index}`} className="block text-sm font-medium text-gray-700">Position</label>
                  <input
                    id={`exp-position-${index}`}
                    {...register(`experience.${index}.position`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div>
                  <label htmlFor={`exp-location-${index}`} className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    id={`exp-location-${index}`}
                    {...register(`experience.${index}.location`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor={`exp-startDate-${index}`} className="block text-sm font-medium text-gray-700">Start Date</label>
                    <input
                      id={`exp-startDate-${index}`}
                      {...register(`experience.${index}.startDate`)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                      placeholder="MM/YYYY"
                    />
                  </div>
                  <div>
                    <label htmlFor={`exp-endDate-${index}`} className="block text-sm font-medium text-gray-700">End Date</label>
                    <input
                      id={`exp-endDate-${index}`}
                      {...register(`experience.${index}.endDate`)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                      placeholder="MM/YYYY or Present"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor={`exp-description-${index}`} className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    id={`exp-description-${index}`}
                    {...register(`experience.${index}.description`)}
                    rows={3}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-bold text-gray-800">Education</h2>
          <button
            type="button"
            onClick={() => appendEdu({ school: '', degree: '', location: '', startDate: '', endDate: '' })}
            className="flex items-center text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </button>
        </div>
        <div className="space-y-6">
          {eduFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-md relative bg-gray-50">
              <button
                type="button"
                onClick={() => removeEdu(index)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`edu-school-${index}`} className="block text-sm font-medium text-gray-700">School</label>
                  <input
                    id={`edu-school-${index}`}
                    {...register(`education.${index}.school`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div>
                  <label htmlFor={`edu-degree-${index}`} className="block text-sm font-medium text-gray-700">Degree</label>
                  <input
                    id={`edu-degree-${index}`}
                    {...register(`education.${index}.degree`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div>
                  <label htmlFor={`edu-location-${index}`} className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    id={`edu-location-${index}`}
                    {...register(`education.${index}.location`)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor={`edu-startDate-${index}`} className="block text-sm font-medium text-gray-700">Start Date</label>
                    <input
                      id={`edu-startDate-${index}`}
                      {...register(`education.${index}.startDate`)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                      placeholder="MM/YYYY"
                    />
                  </div>
                  <div>
                    <label htmlFor={`edu-endDate-${index}`} className="block text-sm font-medium text-gray-700">End Date</label>
                    <input
                      id={`edu-endDate-${index}`}
                      {...register(`education.${index}.endDate`)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                      placeholder="MM/YYYY or Present"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-bold text-gray-800">Skills</h2>
          <button
            type="button"
            onClick={() => appendSkill({ name: '', level: 'Intermediate' })}
            className="flex items-center text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillFields.map((field, index) => (
            <div key={field.id} className="flex items-center space-x-2 bg-gray-50 p-2 rounded-md border">
              <input
                {...register(`skills.${index}.name`)}
                placeholder="Skill"
                className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-1"
              />
              <select
                {...register(`skills.${index}.level`)}
                className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-1"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
              <button
                type="button"
                onClick={() => removeSkill(index)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </form>
  );
};
