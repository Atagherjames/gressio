import CourseCard from '@/components/CourseCard';
import ScreenWrapper from '@/components/ScreenWrapper';
import AppHeader from '@/components/ui/AppHeader';
import COLORS from '@/constants/colors';
import { courses } from '@/constants/data';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
const TAB_BAR_HEIGHT = 90;



const Index = () => {
  return (
    <ScreenWrapper bg={COLORS.milky}>
      <AppHeader title="Course" />
      <ScrollView
        style={{ backgroundColor: COLORS.milky }}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT,
            paddingTop:  50
        }}
        showsVerticalScrollIndicator={false}
      >
      <View
  style={styles.coursePreviewCard}
>
  <CourseCard key={courses[0].id} course={courses[0]} fullWidth />
</View>

    
        <View style={styles.courseGrid}>
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
 

  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 8,
  },

  coursePreviewCard: 
 {
    width: '90%',
    alignSelf: 'center',   
    alignItems: 'center',    
  }
});

export default Index;
