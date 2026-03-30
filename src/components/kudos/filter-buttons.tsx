"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterButton } from "./filter-button";
import { FilterDropdown } from "./filter-dropdown";
import { MOCK_HASHTAGS, MOCK_DEPARTMENTS } from "./mock-data";

export function FilterButtons() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hashtagOpen, setHashtagOpen] = useState(false);
  const [departmentOpen, setDepartmentOpen] = useState(false);

  const currentHashtag = searchParams.get("hashtag");
  const currentDepartment = searchParams.get("department");

  const updateParams = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  return (
    <div className="flex gap-2">
      <div className="relative">
        <FilterButton
          label="Hashtag"
          isOpen={hashtagOpen}
          isActive={currentHashtag !== null}
          onClick={() => {
            setHashtagOpen(!hashtagOpen);
            setDepartmentOpen(false);
          }}
        />
        <FilterDropdown
          options={MOCK_HASHTAGS}
          selectedValue={currentHashtag}
          onSelect={(v) => updateParams("hashtag", v)}
          onClose={() => setHashtagOpen(false)}
          isOpen={hashtagOpen}
        />
      </div>
      <div className="relative">
        <FilterButton
          label="Phong ban"
          isOpen={departmentOpen}
          isActive={currentDepartment !== null}
          onClick={() => {
            setDepartmentOpen(!departmentOpen);
            setHashtagOpen(false);
          }}
        />
        <FilterDropdown
          options={MOCK_DEPARTMENTS}
          selectedValue={currentDepartment}
          onSelect={(v) => updateParams("department", v)}
          onClose={() => setDepartmentOpen(false)}
          isOpen={departmentOpen}
        />
      </div>
    </div>
  );
}
