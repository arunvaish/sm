package com.arun.stockmanagement.repository;

import com.arun.stockmanagement.entity.UiRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UiRecordRepository extends JpaRepository<UiRecord, Long> {
    List<UiRecord> findByModuleNameAndSectionNameOrderByIdDesc(String moduleName, String sectionName);
}
